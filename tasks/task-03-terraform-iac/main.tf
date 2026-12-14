
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = "npipe:////./pipe/docker_engine"
}

resource "docker_image" "node_app" {
  name         = "nginx:alpine"
  keep_locally = true
}

resource "docker_container" "terraform_container" {
  name  = "terraform-nginx-demo"
  image = docker_image.node_app.image_id

  ports {
    internal = 80
    external = 8085
  }
}
