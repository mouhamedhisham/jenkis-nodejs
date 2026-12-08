pipeline {
    agent any

    environment {
        IMAGE     = 'hello-node'
        CONTAINER = 'hello-node'
        PORTS     = '3000:3000'
    }

    stages {
        stage('Build image') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .'
            }
        }
        stage('Verify Node.js app') {
            steps {
                sh 'docker run --rm $IMAGE:$BUILD_NUMBER node --check app.js'
            }
        }
        stage('Run container') {
            steps {
                sh '''
                docker rm -f $CONTAINER || true
                docker run -d --name $CONTAINER -p $PORTS $IMAGE:$BUILD_NUMBER
                '''
            }
        }
        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'docker', usernameVariable: 'DH_USER', passwordVariable: 'DH_TOKEN')]) {
                    sh '''
                    echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin
                    case "$IMAGE" in
                        */*) TARGET_IMAGE="$IMAGE" ;;
                        *)   TARGET_IMAGE="$DH_USER/$IMAGE" ;;
                    esac
                    if [ "$TARGET_IMAGE" != "$IMAGE" ]; then
                        docker tag $IMAGE:$BUILD_NUMBER $TARGET_IMAGE:$BUILD_NUMBER
                        docker tag $IMAGE:latest $TARGET_IMAGE:latest
                    fi
                    docker push $TARGET_IMAGE:$BUILD_NUMBER
                    docker push $TARGET_IMAGE:latest
                    '''
                }
            }
        }
    }

    post {
        always {
            sh 'docker logout || true'
        }
    }
}