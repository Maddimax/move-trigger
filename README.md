# Move Trigger

A simple Express.js webserver that triggers a Docker command to move files from Google Drive to a local directory using rclone.

## Overview

This server provides a single root endpoint (`/`) that executes an rclone Docker command to move files from Google Drive (`gd:ScanSnap`) to the local paperless consume directory (`/mnt/user/appdata/paperless/consume/fresh`).

## Prerequisites

- Node.js 18+ (for local development)
- Docker (for running the containerized version)
- Docker daemon access (for the container to execute Docker commands)

## Local Development

### Installation

```bash
npm install
```

### Starting the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

### Testing

```bash
curl http://localhost:3000
```

## Docker

### Building the Image

```bash
docker build -t move-trigger:latest .
```

Or to tag with your Docker Hub username:

```bash
docker build -t maddimax/move-trigger:latest .
```

### Running the Container

To run the container with Docker daemon access (required for executing the rclone command):

```bash
docker run -p 3000:3000 -v /var/run/docker.sock:/var/run/docker.sock move-trigger:latest
```

Or with Docker Hub image:

```bash
docker run -p 3000:3000 -v /var/run/docker.sock:/var/run/docker.sock maddimax/move-trigger:latest
```

#### Docker Run Options

- `-p 3000:3000`: Maps port 3000 from container to host
- `-v /var/run/docker.sock:/var/run/docker.sock`: Mounts the Docker socket to allow the container to execute Docker commands

## API Endpoints

### GET /

Triggers the rclone Docker command to move files from Google Drive to the paperless consume directory.

**Request:**
```bash
curl http://localhost:3000
```

**Success Response (200):**
```
Docker command executed successfully
```

**Error Response (500):**
```
Error: <error message>
```

## Environment Variables

- `PORT`: Server port (default: `3000`)

Example:
```bash
PORT=8080 npm start
```

Or with Docker:
```bash
docker run -p 8080:8080 -e PORT=8080 -v /var/run/docker.sock:/var/run/docker.sock move-trigger:latest
```

## Pushed Images

The image is pushed to Docker Hub as `maddimax/move-trigger:latest` and can be pulled and run directly:

```bash
docker run -p 3000:3000 -v /var/run/docker.sock:/var/run/docker.sock maddimax/move-trigger:latest
```

## Docker Command Reference

The server executes the following Docker command when the root route is triggered:

```bash
docker run --rm -it \
  --volume /mnt/user/appdata/rclone:/config/rclone \
  --volume /mnt/user/appdata/paperless/consume/fresh:/out \
  rclone/rclone move -v gd:ScanSnap /out
```

This command:
- Runs the rclone Docker image
- Mounts the rclone config from `/mnt/user/appdata/rclone`
- Mounts the output directory at `/mnt/user/appdata/paperless/consume/fresh`
- Moves files from Google Drive's `ScanSnap` folder to the output directory
