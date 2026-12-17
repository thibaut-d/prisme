from typing import Literal

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from prisme_science import MeanRequest, MeanResult, mean
from pydantic import BaseModel, ConfigDict

app = FastAPI(
    title="Prisme",
    version="0.1.0",
    docs_url="/api/docs",
    openapi_url="/api/openapi.json",
    redoc_url=None,
    swagger_ui_oauth2_redirect_url=None,
)


class Health(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)
    status: Literal["ok"] = "ok"


@app.exception_handler(RequestValidationError)
async def validation_error(_request: Request, error: RequestValidationError) -> JSONResponse:
    # Do not echo raw samples or try to encode non-finite numbers in an error.
    return JSONResponse(
        status_code=422,
        content={"detail": [{k: e[k] for k in ("loc", "msg", "type")} for e in error.errors()]},
    )


@app.get("/api/health", operation_id="health")
def health() -> Health:
    return Health()


@app.post("/api/mean", operation_id="computeMean")
def compute_mean(batch: MeanRequest) -> MeanResult:
    """Calculate the arithmetic mean of a bounded batch of measurements."""
    return mean(batch)
