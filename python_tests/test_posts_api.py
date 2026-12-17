import pytest


def test_get_posts_returns_100_posts(api):
    response = api.get("/posts")
    assert response.status_code == 200

    posts = response.json()
    assert isinstance(posts, list)
    assert len(posts) == 100


def test_get_post_has_expected_fields(api):
    response = api.get("/posts/1")
    assert response.status_code == 200

    post = response.json()
    assert post["id"] == 1
    assert post["userId"] == 1
    assert isinstance(post["title"], str)
    assert isinstance(post["body"], str)


@pytest.mark.parametrize("post_id", [1, 2, 3])
def test_get_post_by_id_returns_matching_post(api, post_id):
    response = api.get(f"/posts/{post_id}")
    assert response.status_code == 200
    assert response.json()["id"] == post_id


def test_get_missing_post_returns_404(api):
    response = api.get("/posts/99999")
    assert response.status_code == 404


def test_filter_posts_by_user_id(api):
    response = api.get("/posts", params={"userId": 1})
    assert response.status_code == 200

    posts = response.json()
    assert len(posts) > 0
    assert all(post["userId"] == 1 for post in posts)


def test_create_post(api):
    new_post = {"title": "QA test post", "body": "Created by an automated test", "userId": 1}
    response = api.post("/posts", json=new_post)
    assert response.status_code == 201

    created = response.json()
    assert created["title"] == new_post["title"]
    assert created["body"] == new_post["body"]
    assert created["userId"] == new_post["userId"]
    assert "id" in created