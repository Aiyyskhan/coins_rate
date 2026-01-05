from fastapi import APIRouter
from src.init import cmc_client

router = APIRouter(
    prefix="/cryptocurrencies",
)

@router.get("")
async def get_currencies():
    return await cmc_client.get_cryptocurrency_listings()

@router.get("/{currency_id}")
async def get_currency(currency_id: int):
    return await cmc_client.get_currency_info(id=currency_id)