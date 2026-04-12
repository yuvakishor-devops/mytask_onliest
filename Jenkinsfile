pipeline {
agent any

environment {
    SERVICE_NAME = "aahar"
    AWS_REGION = "ap-southeast-1"
    IMAGE_TAG = "${BUILD_NUMBER}"
}

stages {

    stage('Checkout') {
        steps {
            git branch: 'main',
            credentialsId: 'github-creds',
            url: 'https://github.com/yuvakishor-devops/mytask_onliest.git'
        }
    }

    stage('Install Dependencies') {
        steps {
            sh 'npm install'
        }
    }

    stage('Run Tests') {
        steps {
            sh 'npm test'
        }
    }

    stage('Configure AWS (for ECR)') {
        steps {
            withCredentials([[$class: 'AmazonWebServicesCredentialsBinding',
            credentialsId: 'aws-creds']]) {

                script {
                    env.ACCOUNT_ID = sh(
                        script: "aws sts get-caller-identity --query Account --output text",
                        returnStdout: true
                    ).trim()

                    env.ECR_REGISTRY = "${env.ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
                    env.IMAGE_URI = "${env.ECR_REGISTRY}/${SERVICE_NAME}:${IMAGE_TAG}"
                    env.LATEST_IMAGE = "${env.ECR_REGISTRY}/${SERVICE_NAME}:latest"
                }
            }
        }
    }

    stage('Login to ECR') {
        steps {
            withCredentials([[$class: 'AmazonWebServicesCredentialsBinding',
            credentialsId: 'aws-creds']]) {

                sh """
                aws ecr get-login-password --region ${AWS_REGION} | \
                docker login --username AWS --password-stdin ${ECR_REGISTRY}
                """
            }
        }
    }

    stage('Build, Tag & Push Image') {
        steps {
            sh """
            # Build image
            docker build -t ${SERVICE_NAME}:${IMAGE_TAG} .

            # Tag images
            docker tag ${SERVICE_NAME}:${IMAGE_TAG} ${IMAGE_URI}
            docker tag ${SERVICE_NAME}:${IMAGE_TAG} ${LATEST_IMAGE}

            # Push images to ECR
            docker push ${IMAGE_URI}
            docker push ${LATEST_IMAGE}

            # Cleanup local images
            docker rmi ${SERVICE_NAME}:${IMAGE_TAG} ${IMAGE_URI} ${LATEST_IMAGE} || true
            """
        }
    }

    stage('Deploy to EKS') {
        steps {
            sh """
            # Use EC2 IAM role (NOT Jenkins credentials)
            aws eks update-kubeconfig --region ${AWS_REGION} --name devops-cluster

            # Apply manifests
            kubectl apply -f k8s/deployment.yaml
            kubectl apply -f k8s/service.yaml
            kubectl apply -f k8s/ingress.yaml

            # Update image dynamically
            kubectl set image deployment/aahar-deployment \
            aahar-container=${IMAGE_URI} --record

            # Wait for rollout
            kubectl rollout status deployment/aahar-deployment
            """
        }
    }
}

}
