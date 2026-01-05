from aiohttp import ClientSession
from async_lru import alru_cache

class HttpClient:
    def __init__(self, base_url: str, api_key: str) -> None:
        self.session = ClientSession(
            base_url=base_url,
            headers={
                "Accepts": "application/json",
                "X-CMC_PRO_API_KEY": api_key,
            },
        )

class CMCClient(HttpClient):
    def __init__(self, base_url: str, api_key: str) -> None:
        super().__init__(base_url, api_key)

    @alru_cache(maxsize=32)
    async def get_cryptocurrency_listings(self, start: int = 1, limit: int = 100, convert: str = "USD") -> dict:
        # params = {
        #     "start": start,
        #     "limit": limit,
        #     "convert": convert,
        # }
        # async with self.session.get("/v1/cryptocurrency/listings/latest", params=params) as response:
        async with self.session.get("/v1/cryptocurrency/listings/latest") as response:
            result = await response.json()
            return result["data"]
    
    @alru_cache(maxsize=32)
    async def get_currency_info(self, id: int) -> dict: #symbol: str) -> dict:
        params = {
            # "symbol": symbol,
            "id": id,
        }
        async with self.session.get("/v2/cryptocurrency/quotes/latest", params=params) as response:
            result = await response.json()
            return result["data"][str(id)] #[symbol]