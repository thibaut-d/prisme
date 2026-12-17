from math import fsum
from typing import Annotated

from pydantic import BaseModel, ConfigDict, Field

# The bound also keeps the sum of an entire batch within float range.
Sample = Annotated[float, Field(strict=True, allow_inf_nan=False, ge=-1e100, le=1e100)]


class MeanRequest(BaseModel):
    """A nonempty batch. All samples must use the same unit."""

    model_config = ConfigDict(extra="forbid", frozen=True)
    values: tuple[Sample, ...] = Field(min_length=1, max_length=1000)


class MeanResult(BaseModel):
    """Arithmetic mean in the input unit and number of samples used."""

    model_config = ConfigDict(extra="forbid", strict=True, frozen=True, allow_inf_nan=False)
    mean: float
    count: int = Field(ge=1, le=1000)


def mean(batch: MeanRequest) -> MeanResult:
    """Accumulate with compensation for cancellation across magnitudes."""
    count = len(batch.values)
    return MeanResult(mean=fsum(batch.values) / count, count=count)
