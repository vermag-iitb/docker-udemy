# docker-udemy
This is docker course from basics to advance

I need an image here explaining the following:
1. docker runs on docker engine
2. docker engine runs on windows (OS) kernel runs on hardware
3. containers run on docker engine
4. Images are by default are pulled from `https://hub.docker.com/`
5. Other container registries: Digital ocean, ECR, Google cloud artifactory, etc.  

### Notes
1. docker engine exposes some apis
2. `Dockerfile` - Docker config file using following commands: 
   ```shell
   FROM ubuntu # base image to start with
   COPY index.js index.js # take index.js from local machine and copy to image
   RUN <command>
   WORKDIR /home/app
   EXPOSE 8000 # exposed 8000 port on host port such that developer can check docker inspect and use port mapping argument. We can expose multiple ports as well
   ```
3. Build image
   ```shell
   docker build -t my-app .
   ```
4. Optimizing images
    - use official images with base OS like alpine, etc.
5. Push images to Container registries:
    - `docker login`
    - `docker build -t vermagiitb/demo-node-app .`
    - `docker push vermagiitb/demo-node-app`
   or
    - `docker login`
    - `docker build -t my-app .`
    - `docker tag my-app vermagiitb/demo-node-app:v1`
    - `docker push vermagiitb/demo-node-app:v1`

### Multi-stage Docker images
Build inside Docker to avoid installing TypeScript locally. The final image leaves out src/, 	sconfig.json and dev dependencies.

1. Define a shared stage with `FROM node:24-alpine AS base`.
    - `FROM base AS builder` -> compile the application.
    - `FROM base AS runner` -> install production dependencies and run the app.
    - `COPY --from=builder /home/app/dist ./dist` -> copy compiled files into the runner.
2. Build from the repository root.
    - `docker build -t ts-app-new ./TypeScript-APP` -> build the final stage.
    - `docker build --target builder -t ts-builder ./TypeScript-APP` -> stop at the builder stage.
    - See [TypeScript setup and troubleshooting](TypeScript-APP/typeScript-project.md).

### Container security practices
- never run the start command as container admin
- always create users inside it, so that flow is not with root user
- Commands: 
    ```shell
    RUN addgroup --system --gid 1001 nodejs
    RUN adduser --system -uid 1001 nodejs
    USER nodejs
    ```

### Commands
#### Information commands:
1. version command -> `docker version`
2. info command -> `docker info` -> information about OS/kernel/memory related to docker and about docker
3. ps command -> 
    - Command: `docker ps -a`
    - Other similar commands: `docker ps` or `docker container list` or `docker conatiner ls` or `docker conatiner ls -a`
    - Purpose: to list all running containers
    - where, 
        - `-a` or `--all` -> all containers incl. exited state
4. images command
    - Command: `docker images -a`
    - Other similar commands: `docker image list` or `docker images` or `docker images --all`
    - Purpose: to list all running containers
    - where, 
        - `-a` or `--all` -> all images, incl. intermediate images
5. image command
    - Command A: `docker image inspect <image-name>`
        - where, inspect - details about the original image in a remote repository (e.g., arch, size, command, driver, etc.)
    - Command B: `docker image rm <image-name>`
        - where, rm - is to remove the image, if there is no running container of this image
    - Command C: `docker image pull <image>`
        - same as `docker pull <image>`, hence ignore this
    - Command D: `docker image push <image>`
        - to push our images to remote repository like docker hub
    - Command E: `docker image tag <tag>`
        - used to tag an image to allow only a particular tag to be deployed
    - Command F: `docker image prune`
        - used to remove the dangling images (what are those?)
6. container command
    - Command A: `docker container rm <container-names/id separated by space>`
        - where, rm - is to remove a particular container (with data)
        - Other similar commands: `docker container remove` or `docker rm`
#### Working with images
1. run command
    - Command: `docker run -itd -p <HOST_PORT>:<CONTAINER_PORT> <image-name> -e <env_variable>` or `docker run -itd <image-name> <cmd>`
    - Purpose: to spin up a container using an existing image
    - where, 
        - `-i` -> interactively, without this the image will be pulled and standard input will be open
        - `-t` -> connect my terminal to the container terminal, and we can work inside container
        - `--name` -> to container a specific name of choice
        - `-p <HOST_PORT>:<CONTAINER_PORT>` -> port mapping, we can add as many port mappings in the same command, even same port on multiple host ports. 
            - E.g., `docker run -it -p 8000:8000 -p 8001:8001 -p 8002:8002 my-app`
        - `-P` -> used when port is exposed inside image and then docker will automatic mapping to some port and not same port by default
        - `--rm` - remove container when the container is killed
        - `-d` - detached mode, such that terminal session is not blocked by the running app
        - `-e` - to pass environment variables as needed inside the src scripts
            - E.g., docker run -it -p 3000:3000 -e PORT=3000 my-ts-app
        - `-envfile=./.env` - to define and pass all env variables from a .env file
    - `Note:` 
        - it uses entrypoint to connect the terminal to, e.g., if Cmd: /bin/bash, then the `-it` will connect to bash command line inside the container terminal. Infact we can directly run the command in that terminal directly
        - E.g., `docker run -it busybox ping google.com`
2. pull command
    - Command: `docker pull <image>`
    - Purpose: to pull image for future purpose, but won't run it
3. kill command
    - Command: `docker kill <container-name>`
    - Purpose: killing the container is not removing the data, it only shuts it down. However, container remove is to remove the container itself with all data.
4. build command
    - Command: `docker build -t <image-name> -f <Dockerfile> <build-context>`
    - Purpose: to build image using the Dockerfile
    - `-t` - to give image name
    - `-f` - specify the Dockerfile (optional for the default Dockerfile)
    - Layers above the changed layer will be cached and used, while below it will re-run
5. push command
    - Command: `docker push <image-full-name-with-docker-image>`
