
from datetime import datetime, timezone

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    UniqueConstraint,
)
from sqlalchemy.orm import declarative_base, relationship

Base = declarative_base()


class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    industry = Column(String(100), nullable=False)
    subindustry = Column(String(100), nullable=False)

    game_companies = relationship("GameCompany", back_populates="company")


class Game(Base):
    __tablename__ = "games"

    id = Column(String(8), primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    status = Column(String(50), nullable=False)
    created_at = Column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )

    game_companies = relationship(
        "GameCompany",
        back_populates="game",
        cascade="all, delete-orphan",
    )


class GameCompany(Base):
    __tablename__ = "game_companies"
    __table_args__ = (
        UniqueConstraint("game_id", "company_id", name="uq_game_companies_game_company"),
    )

    id = Column(Integer, primary_key=True, index=True)
    game_id = Column(String(8), ForeignKey("games.id", ondelete="CASCADE"), nullable=False)
    company_id = Column(
        Integer,
        ForeignKey("companies.id", ondelete="CASCADE"),
        nullable=False,
    )

    game = relationship("Game", back_populates="game_companies")
    company = relationship("Company", back_populates="game_companies")


class GameStockPrice(Base):
    __tablename__ = "game_stock_prices"
    __table_args__ = (
        UniqueConstraint(
            "game_id",
            "company_id",
            "elapsed_seconds",
            name="uq_game_stock_prices_game_company_elapsed",
        ),
    )

    id = Column(Integer, primary_key=True, index=True)
    game_id = Column(
        String(8),
        ForeignKey("games.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    company_id = Column(
        Integer,
        ForeignKey("companies.id", ondelete="CASCADE"),
        nullable=False,
    )
    elapsed_seconds = Column(Integer, nullable=False)
    price = Column(Integer, nullable=False)
    recorded_at = Column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )


class CompanyPerformance(Base):
    __tablename__ = "company_performance"

    company_id = Column(
        Integer,
        ForeignKey("companies.id", ondelete="CASCADE"),
        primary_key=True,
    )
    performance = Column(Integer, nullable=False)

    company = relationship("Company")


class StockPrice(Base):
    __tablename__ = "stock_prices"

    company_id = Column(
        Integer,
        ForeignKey("companies.id", ondelete="CASCADE"),
        primary_key=True,
    )
    price = Column(Integer, nullable=False)

    company = relationship("Company")