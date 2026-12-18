from fractions import Fraction
from math import inf, nan

import pytest
from prisme_science import MeanRequest, mean
from pydantic import ValidationError


@pytest.mark.parametrize(
    "values",
    [
        (2.0,),
        (-3.5, 0.0, 7.25),
        (1e20, 1.0, -1e20),
        (1e100,) * 1000,
        (2e-24, 4e-24),
        (0.01, 0.0, 0.0),
    ],
)
def test_matches_exact_rational_reference(values: tuple[float, ...]) -> None:
    reference = sum(Fraction(x) for x in values) / len(values)
    result = mean(MeanRequest(values=values))
    assert result.mean == pytest.approx(float(reference), rel=1e-14, abs=0)
    assert result.count == len(values)


@pytest.mark.parametrize("values", [[], [inf], [nan], [1e101], [True], ["1"], [0] * 1001])
def test_bad_samples(values: list[object]) -> None:
    with pytest.raises(ValidationError):
        MeanRequest.model_validate({"values": values})
