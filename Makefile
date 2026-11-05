CURRENT_DIR=$(shell pwd)
BRANCH_STAGING = staging
BRANCH_MASTER = master
REMOTE = origin

APP=$(shell basename ${CURRENT_DIR})

PROJECT_NAME=${PROJECT_NAME}
REGISTRY=${REGISTRY}
TAG=latest
ENV_TAG=latest

clear:
	rm -rf ${CURRENT_DIR}/bin/*

build-image:
	docker build --platform=linux/amd64 --rm -t ${REGISTRY}/${PROJECT_NAME}/${APP}:${TAG} -f ./Dockerfile . 
	docker tag ${REGISTRY}/${PROJECT_NAME}/${APP}:${TAG} ${REGISTRY}/${PROJECT_NAME}/${APP}:${ENV_TAG}

push-image:
	docker push ${REGISTRY}/${PROJECT_NAME}/${APP}:${TAG}
	docker push ${REGISTRY}/${PROJECT_NAME}/${APP}:${ENV_TAG}
