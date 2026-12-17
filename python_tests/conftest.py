import os

import pytest
import requests

BASE_URL = os.getenv("API_BASE_URL", "https://jsonplaceholder.typicode.com")


class ApiClient:
    """Small wrapper around requests.Session with a base URL and a default timeout."""

    def __init__(self, base_url: str):
        self.base_url = base_url
        self.session = requests.Session()

    def get(self, path: str, **kwargs):
        return self.session.get(self.base_url + path, timeout=10, **kwargs)

    def post(self, path: str, **kwargs):
        return self.session.post(self.base_url + path, timeout=10, **kwargs)


@pytest.fixture(scope="session")
def api():
    return ApiClient(BASE_URL)