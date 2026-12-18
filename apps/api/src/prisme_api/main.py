import json
from decimal import Decimal, InvalidOperation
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


class ValidationError(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)
    loc: tuple[str | int, ...]
    msg: str
    type: str


class HTTPValidationError(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)
    detail: list[ValidationError]


@app.exception_handler(RequestValidationError)
async def validation_error(_request: Request, error: RequestValidationError) -> JSONResponse:
    # Do not echo raw samples or try to encode non-finite numbers in an error.
    issues = [
        ValidationError(loc=tuple(e["loc"]), msg=e["msg"], type=e["type"]) for e in error.errors()
    ]
    return JSONResponse(
        status_code=422, content=HTTPValidationError(detail=issues).model_dump(mode="json")
    )


@app.get("/api/health", operation_id="health")
def health() -> Health:
    return Health()


def _validate_precision(body: bytes, batch: MeanRequest) -> None:
    # FastAPI already validated the shape. Keep each number as text until we know its index.
    tokens: list[str] = json.loads(body, parse_float=str, parse_int=str)["values"]
    for index, (token, value) in enumerate(zip(tokens, batch.values, strict=True)):
        try:
            preserved = Decimal(token) == Decimal(str(value))
        except InvalidOperation:
            # An extreme exponent can exceed Decimal's range even when float returned zero.
            preserved = False
        if not preserved:
            raise RequestValidationError(
                [
                    {
                        "loc": ("body", "values", index),
                        "type": "precision_loss",
                        "msg": "Send a number that round-trips through double precision.",
                    }
                ]
            )


@app.post("/api/mean", operation_id="computeMean", responses={422: {"model": HTTPValidationError}})
async def compute_mean(batch: MeanRequest, request: Request) -> MeanResult:
    """Calculate the arithmetic mean of a bounded batch of measurements.

    Each JSON number must retain its decimal value when converted to a double and
    written back in its shortest decimal form. HTTP 422 reports `precision_loss`
    at the first affected sample's zero-based index.
    """
    _validate_precision(await request.body(), batch)
    return mean(batch)
