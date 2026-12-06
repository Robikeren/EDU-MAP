
from functools import lru_cache
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


BACKEND_DIR = Path(__file__).resolve().parents[2]
PROJECT_ROOT = BACKEND_DIR.parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(
            PROJECT_ROOT / ".env",
            BACKEND_DIR / ".env",
        ),
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    app_name: str = "EDU-MAP API"
    app_version: str = "1.0.0"
    app_description: str = (
        "Education Mapping and Analytics Platform API"
    )

    api_prefix: str = "/api"

    debug: bool = False

    allowed_origins: list[str] = Field(
        default=[
            "http://localhost:5173",
            "http://127.0.0.1:5173",
        ]
    )

    data_dir: Path = PROJECT_ROOT / "data" / "processed"

    schools_file: str = "schools-clean.csv"
    regions_file: str = "regions-clean.csv"
    regional_aggregation_file: str = "regional-aggregation.csv"

    csv_encoding: str = "utf-8"

    @property
    def schools_path(self) -> Path:
        return self.data_dir / self.schools_file

    @property
    def regions_path(self) -> Path:
        return self.data_dir / self.regions_file

    @property
    def regional_aggregation_path(self) -> Path:
        return self.data_dir / self.regional_aggregation_file


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
