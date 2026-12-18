"""Build and smoke-test Prisme on a dedicated, local K3s node."""

import argparse
import hashlib
import json
import os
import socket
import subprocess
import time
from http.client import HTTPConnection, HTTPException
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
OWNER = hashlib.sha256(os.fsencode(ROOT)).hexdigest()[:12]
CLUSTER = f"prisme-{OWNER}"
SERVICES = ("api", "web")
WEB_PORT = 8080
KUBE_PORT = 6550


def run(*args: str, capture: bool = False) -> str:
    result = subprocess.run(
        args, cwd=ROOT, check=True, stdout=subprocess.PIPE if capture else None, text=True
    )
    return result.stdout or ""


def server_state() -> str | None:
    """Require both the exact server name and the checkout label before reuse or deletion."""
    server = run(
        "docker",
        "ps",
        "-a",
        "--filter",
        f"name=^/k3d-{CLUSTER}-server-0$",
        "--format",
        '{{.State}} {{.Label "prisme.checkout"}}',
        capture=True,
    ).strip()
    if not server:
        return None
    state, _, owner = server.partition(" ")
    if owner != OWNER:
        raise SystemExit(f"Étiquette inattendue sur {CLUSTER}. Opération annulée.")
    return state


def check_ports() -> None:
    for port in (WEB_PORT, KUBE_PORT):
        with socket.socket() as probe:
            try:
                probe.bind(("127.0.0.1", port))
            except OSError as error:
                raise SystemExit(
                    f"Port local {port} indisponible. Vérifiez le service actif et "
                    "k3d cluster list avant de relancer. Aucune image reconstruite."
                ) from error


def request(path: str, body: str | None = None) -> bytes:
    connection = HTTPConnection("127.0.0.1", WEB_PORT, timeout=3)
    try:
        connection.request(
            "POST" if body else "GET", path, body, {"Content-Type": "application/json"}
        )
        response = connection.getresponse()
        if response.status != 200:
            raise HTTPException(f"{path} → HTTP {response.status}")
        return response.read()
    finally:
        connection.close()


def smoke_test() -> None:
    deadline = time.monotonic() + 60
    while True:
        try:
            if b"<html" not in request("/").lower():
                raise HTTPException("Accueil HTML introuvable")
            if json.loads(request("/api/health")) != {"status": "ok"}:
                raise HTTPException("Réponse de santé inattendue")
            result = json.loads(request("/api/mean", '{"values":[1,2,3]}'))
            if result != {"count": 3, "mean": 2.0}:
                raise HTTPException("Résultat de calcul inattendu")
            print(f"Accueil et API vérifiés sur http://127.0.0.1:{WEB_PORT}")
            return
        except (OSError, HTTPException, ValueError) as error:
            if time.monotonic() >= deadline:
                raise SystemExit(f"Échec du test HTTP sur {CLUSTER} : {error}") from error
            time.sleep(2)


def deploy(state: str | None, config: Path) -> None:
    if state != "running":
        check_ports()
    if state is None:
        run(
            "k3d",
            "cluster",
            "create",
            CLUSTER,
            "--kubeconfig-update-default=false",
            "--kubeconfig-switch-context=false",
            "--runtime-label",
            f"prisme.checkout={OWNER}@server:0",
            "--api-port",
            f"127.0.0.1:{KUBE_PORT}",
            "--port",
            f"127.0.0.1:{WEB_PORT}:30080@server:0",
            "--k3s-arg=--disable=traefik@server:0",
            "--timeout",
            "180s",
        )
    elif state != "running":
        run("k3d", "cluster", "start", CLUSTER, "--timeout", "180s")

    # Let Docker reserve the shared host ports before replacing the local image tags.
    images = [f"prisme-{service}:local" for service in SERVICES]
    for service, image in zip(SERVICES, images, strict=True):
        run("docker", "build", "-f", f"infra/{service}.Dockerfile", "-t", image, ".")

    config.write_text(run("k3d", "kubeconfig", "get", CLUSTER, capture=True), encoding="utf-8")
    run("k3d", "image", "import", *images, "--cluster", CLUSTER)
    kubectl = ("kubectl", "--context", f"k3d-{CLUSTER}", "--namespace", "prisme")
    run(*kubectl, "apply", "-k", "infra/k8s")
    for service in SERVICES:
        deployment = f"deployment/prisme-{service}"
        if state is not None:
            # A local rebuild reuses the tag. Replace the pods to pick up the imported image.
            run(*kubectl, "rollout", "restart", deployment)
        run(*kubectl, "rollout", "status", deployment, "--timeout=180s")
    smoke_test()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("up", "down"))
    action = parser.parse_args().action
    with TemporaryDirectory() as directory:
        config = Path(directory) / "config"
        os.environ["KUBECONFIG"] = str(config)
        state = server_state()
        if action == "up":
            deploy(state, config)
        elif state is not None:
            config.write_text(
                run("k3d", "kubeconfig", "get", CLUSTER, capture=True), encoding="utf-8"
            )
            run("k3d", "cluster", "delete", CLUSTER)
        else:
            print(f"Cluster {CLUSTER} déjà absent.")


if __name__ == "__main__":
    main()
