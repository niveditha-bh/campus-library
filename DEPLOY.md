# Campus Library Deployment

## Part 1: Repository
Commands:
- git init
- git branch -M main
- git add .
- git commit -m "initial app"
- git checkout -b deploy

## Part 2: Docker Images
Commands:
- docker build -t library-backend:v1 ./backend
- docker build -t library-frontend:v1 ./frontend

## Part 3: Docker Compose
Commands:
- docker compose up -d --build
- docker compose ps
NAME              IMAGE                     COMMAND                  SERVICE    CREATED         STATUS                   PORTS
campus-backend    campus-library-backend    "docker-entrypoint.s…"   backend    2 minutes ago   Up 2 minutes             5001/tcp
campus-db         postgres:17-alpine        "docker-entrypoint.s…"   db         2 minutes ago   Up 2 minutes (healthy)   5432/tcp
campus-frontend   campus-library-frontend   "/docker-entrypoint.…"   frontend   2 minutes ago   Up 2 minutes             0.0.0.0:8080->80/tcp, [::]:8080->80/tcp
## Part 4: Kubernetes Deployment

### Create db-init ConfigMap

Command:

kubectl create configmap db-init --from-file=init.sql=db/init.sql

Output:

configmap/db-init created

## Part 5: Kubernetes Deployment

### Kubernetes Secret

kubectl create secret generic db-secret \
  --from-literal=DB_USER=librarian \
  --from-literal=DB_PASSWORD='<password>'

### ConfigMap

kubectl apply -f k8s/app-config.yaml

kubectl create configmap db-init --from-file=init.sql=db/init.sql

### PVC

kubectl apply -f k8s/db-pvc.yaml

### Deployments

kubectl apply -f k8s/

### Pod output

## Part 5: Kubernetes Deployment

### Kubernetes Secret

kubectl create secret generic db-secret \
  --from-literal=DB_USER=librarian \
  --from-literal=DB_PASSWORD='<password>'

### ConfigMap

kubectl apply -f k8s/app-config.yaml

kubectl create configmap db-init --from-file=init.sql=db/init.sql

### PVC

kubectl apply -f k8s/db-pvc.yaml

### Deployments

kubectl apply -f k8s/

### Pod output
NAME                        READY   STATUS    RESTARTS   AGE     IP           NODE              NOMINATED NODE   READINESS GATES
backend-5f78c548b8-799w7    1/1     Running   0          4m12s   10.244.1.2   desktop-worker    <none>           <none>
backend-5f78c548b8-b6f44    1/1     Running   0          4m12s   10.244.2.4   desktop-worker2   <none>           <none>
db-79ccf885bf-kdq47         1/1     Running   0          9m36s   10.244.2.3   desktop-worker2   <none>           <none>
frontend-74689c7596-nrpjt   1/1     Running   0          3m6s    10.244.1.3   desktop-worker    <none>           <none>
frontend-74689c7596-w9wt4   1/1     Running   0          3m6s    10.244.2.5   desktop-worker2   <none>           <none>

## Part 6: Persistence Proof

### Delete database pod

kubectl delete pod db-79ccf885bf-kdq47

### Check replacement pod

kubectl get pods

## Part 6: Persistence Proof

### Delete database pod

kubectl delete pod db-79ccf885bf-kdq47

### Check replacement pod

kubectl get pods

NAME                        READY   STATUS    RESTARTS   AGE
backend-5f78c548b8-799w7    1/1     Running   0          11m
backend-5f78c548b8-b6f44    1/1     Running   0          11m
db-79ccf885bf-bz75j         1/1     Running   0          14s
frontend-74689c7596-nrpjt   1/1     Running   0          10m
frontend-74689c7596-w9wt4   1/1     Running   0          10m


### Verify book persistence

Opened http://localhost:8080.

Confirmed that the previously added book was still present after the database pod was deleted and recreated.


## Part 7: Release v2 and Rollback

### Build v2 image

docker build -t library-backend:v2 ./backend

### Update deployment

kubectl apply -f k8s/backend.yaml

### Rollout history before rollback

Command: kubectl rollout history deployment/backend

Output: deployment.apps/backend REVISION CHANGE-CAUSE 1 <none> 2 <none>

### Rollback command

kubectl rollout undo deployment/backend

### Rollout status

kubectl rollout status deployment/backend

### Rollout history after rollback

Command: kubectl rollout history deployment/backend

Output: deployment.apps/backend REVISION CHANGE-CAUSE 2 <none> 3 <none>

### Verification

Confirmed Backend v2 appeared after upgrading.

Confirmed Backend v1 appeared after rollback.
