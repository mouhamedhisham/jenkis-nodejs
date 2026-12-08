pipeline {
    agent any

environment {
        IMAGE     = 'hello-node'
        CONTAINER = 'hello-node'
        PORTS     = '3000:3000'
    }

    stages {
        stage('Run script') {
            steps {
                sh 'chmod +x hello.sh && ./hello.sh'
            }
        }
        stage('Build image') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .'
            }
        }
        stage('Run container') {
            steps {
                sh '''
                docker rm -f hello-flask || true
                docker run -d --name hello-flask -p 5000:5000 $IMAGE:$BUILD_NUMBER
                '''
            }
        }
        stage('Push to Docker Hub') {
            steps {
                    withCredentials([usernamePassword(credentialsId: 'docker', usernameVariable: 'DH_USER', passwordVariable: 'DH_TOKEN')]) { 
                    sh '''
                    echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin
                    docker push $IMAGE:$BUILD_NUMBER
                    docker push $IMAGE:latest
                    '''
                }
            }
        }
    }

    post {
        always {
            sh 'docker logout'
        }
    }
}