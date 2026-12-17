"""Statistical contracts and calculations, independent of HTTP."""

from ._mean import MeanRequest, MeanResult, mean

__all__ = ["MeanRequest", "MeanResult", "mean"]
