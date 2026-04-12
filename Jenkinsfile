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
                url: 'https://github.com/YOUR_USERNAME/YOUR_REPO.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test Application') {
            steps {
                sh 'npm test'
            }
        }

        stage('Configure AWS') {
            steps {
                script {
                    env.AWS_ACCOUNT_ID = sh(
                        script: "aws sts get-caller-identity --query Account --output text",
                        returnStdout: true
                    ).trim()

                    env.ECR_REGISTRY = "${env.AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
                    env.IMAGE_URI = "${env.ECR_REGISTRY}/${SERVICE_NAME}:${IMAGE_TAG}"
                }
            }
        }

        stage('Login to ECR') {
            steps {
                sh """
                aws ecr get-login-password --region ${AWS_REGION} | \
                docker login --username AWS --password-stdin ${ECR_REGISTRY}
                """
            }
        }

        stage('Build Docker Image') {
            steps {
                sh """
                docker build -t ${SERVICE_NAME}:${IMAGE_TAG} .
                docker tag ${SERVICE_NAME}:${IMAGE_TAG} ${IMAGE_URI}
                """
            }
        }

        stage('Push to ECR') {
            steps {
                sh 'docker push ${IMAGE_URI}'
            }
        }

        stage('Deploy to EKS') {
            steps {
                sh """
                aws eks update-kubeconfig --region ${AWS_REGION} --name devops-cluster

                sed "s|IMAGE_URI|${IMAGE_URI}|g" k8s/deployment.yaml | kubectl apply -f -

                kubectl apply -f k8s/service.yaml
                kubectl apply -f k8s/ingress.yaml
                """
            }
        }
    }
}
