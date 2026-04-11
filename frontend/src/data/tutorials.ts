export interface TutorialStep {
  step: number;
  title: string;
  content: string;
  code?: string;
  codeLanguage?: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: string;
  steps: TutorialStep[];
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  tutorialCount: number;
}

export const categories: Category[] = [
  { id: "docker", name: "Docker", icon: "🐳", description: "容器化部署", tutorialCount: 3 },
  { id: "kubernetes", name: "Kubernetes", icon: "☸️", description: "容器编排", tutorialCount: 2 },
  { id: "monitoring", name: "监控系统", icon: "📊", description: "监控与可视化", tutorialCount: 3 },
  { id: "webserver", name: "Web服务器", icon: "🌐", description: "Web服务配置", tutorialCount: 2 },
  { id: "database", name: "数据库", icon: "🗄️", description: "数据库部署", tutorialCount: 3 },
  { id: "cicd", name: "CI/CD", icon: "🔄", description: "持续集成部署", tutorialCount: 3 },
  { id: "mq", name: "消息队列", icon: "📨", description: "消息队列服务", tutorialCount: 2 },
  { id: "security", name: "安全工具", icon: "🔒", description: "安全加固", tutorialCount: 2 },
];

export const tutorials: Tutorial[] = [
  {
    id: "docker-basics",
    title: "Docker 基础入门",
    description: "从零开始学习Docker基本概念和命令",
    category: "docker",
    difficulty: "easy",
    estimatedTime: "30分钟",
    tags: ["docker", "基础", "入门"],
    steps: [
      {
        step: 1,
        title: "安装 Docker",
        content: "在 Ubuntu/Debian 系统上安装 Docker Engine",
        code: `sudo apt update
sudo apt install -y apt-transport-https ca-certificates curl gnupg lsb-release

# 添加 Docker GPG 密钥
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

# 添加 Docker APT 源
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# 安装 Docker
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "启动并验证 Docker",
        content: "启动 Docker 服务并运行第一个容器",
        code: `# 启动 Docker 服务
sudo systemctl start docker
sudo systemctl enable docker

# 验证 Docker 安装
docker --version
docker run hello-world`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "Docker 常用命令",
        content: "掌握日常使用的 Docker 命令",
        code: `# 镜像操作
docker images                    # 查看本地镜像
docker pull nginx:latest        # 拉取镜像
docker rmi <image_id>           # 删除镜像

# 容器操作
docker ps -a                    # 查看所有容器
docker run -d --name mynginx nginx  # 后台运行容器
docker stop <container_id>      # 停止容器
docker rm <container_id>        # 删除容器

# 查看日志
docker logs -f <container_id>

# 进入容器
docker exec -it <container_id> /bin/bash`,
        codeLanguage: "bash"
      }
    ]
  },
  {
    id: "docker-compose",
    title: "Docker Compose 部署",
    description: "使用 Docker Compose 管理多容器应用",
    category: "docker",
    difficulty: "medium",
    estimatedTime: "45分钟",
    tags: ["docker", "compose", "编排"],
    steps: [
      {
        step: 1,
        title: "安装 Docker Compose",
        content: "安装 Docker Compose V2",
        code: `# 方法1: 作为 Docker 插件安装 (Docker V24+ 已包含)
docker compose version

# 方法2: 独立安装
sudo curl -L "https://github.com/docker/compose/releases/download/v2.24.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "编写 docker-compose.yml",
        content: "创建一个 WordPress 栈配置",
        code: `version: '3.8'

services:
  db:
    image: mysql:8.0
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD:wordpress
      MYSQL_DATABASE:wordpress
      MYSQL_USER:wordpress
      MYSQL_PASSWORD:wordpress
    volumes:
      - db_data:/var/lib/mysql
    networks:
      - wordpress

  wordpress:
    image: wordpress:latest
    restart: always
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST:db
      WORDPRESS_DB_USER:wordpress
      WORDPRESS_DB_PASSWORD:wordpress
      WORDPRESS_DB_NAME:wordpress
    volumes:
      - wp_data:/var/www/html
    depends_on:
      - db
    networks:
      - wordpress

volumes:
  db_data:
  wp_data:

networks:
  wordpress:`,
        codeLanguage: "yaml"
      },
      {
        step: 3,
        title: "启动和管理服务",
        content: "使用 Docker Compose 管理应用栈",
        code: `# 启动服务
docker compose up -d

# 查看服务状态
docker compose ps

# 查看日志
docker compose logs -f

# 停止服务
docker compose down

# 重新构建并启动
docker compose up -d --build

# 查看服务详情
docker compose config`,
        codeLanguage: "bash"
      }
    ]
  },
  {
    id: "docker-optimization",
    title: "Docker 镜像优化",
    description: "构建更小、更快的 Docker 镜像",
    category: "docker",
    difficulty: "hard",
    estimatedTime: "60分钟",
    tags: ["docker", "优化", "镜像"],
    steps: [
      {
        step: 1,
        title: "多阶段构建",
        content: "使用多阶段构建减小镜像体积",
        code: `# 构建阶段 - 使用构建镜像
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

# 运行阶段 - 使用精简镜像
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/index.js"]`,
        codeLanguage: "dockerfile"
      },
      {
        step: 2,
        title: "优化 .dockerignore",
        content: "排除不必要的文件",
        code: `node_modules
npm-debug.log
.git
.gitignore
README.md
.env*
*.md
tests/
coverage/
.vscode/
.idea/
dist/
build/
*.log`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "使用构建缓存",
        content: "合理安排层缓存顺序",
        code: `# 错误示例 - 每次修改代码都重新安装依赖
COPY . .
RUN npm install

# 正确示例 - 先复制依赖文件，安装后再复制代码
COPY package*.json ./
RUN npm ci
COPY src/ ./src/
RUN npm run build`,
        codeLanguage: "dockerfile"
      }
    ]
  },
  {
    id: "k8s-basics",
    title: "Kubernetes 基础",
    description: "Kubernetes 核心概念和基本操作",
    category: "kubernetes",
    difficulty: "medium",
    estimatedTime: "60分钟",
    tags: ["k8s", "kubernetes", "入门"],
    steps: [
      {
        step: 1,
        title: "安装 Minikube",
        content: "在本地搭建 Kubernetes 环境",
        code: `# 安装 kubectl
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
chmod +x kubectl
sudo mv kubectl /usr/local/bin/

# 安装 Minikube
curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64
sudo install minikube-linux-amd64 /usr/local/bin/minikube

# 启动 Minikube
minikube start --driver=docker
minikube status`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "部署第一个应用",
        content: "创建 Deployment 并暴露服务",
        code: `# 创建 Deployment
kubectl create deployment nginx --image=nginx

# 扩缩容
kubectl scale deployment nginx --replicas=3

# 暴露服务
kubectl expose deployment nginx --port=80 --type=NodePort

# 查看 Pod 状态
kubectl get pods -o wide

# 查看服务
kubectl get svc

# 访问应用
minikube service nginx`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "使用 kubectl 管理资源",
        content: "常用 kubectl 命令",
        code: `# 查看资源
kubectl get nodes
kubectl get pods
kubectl get deployments
kubectl get svc
kubectl get configmaps
kubectl get secrets

# 查看详情
kubectl describe pod <pod-name>
kubectl describe deployment <deployment-name>

# 查看日志
kubectl logs <pod-name>
kubectl logs -f <pod-name>

# 进入容器
kubectl exec -it <pod-name> -- /bin/bash

# 删除资源
kubectl delete deployment nginx
kubectl delete svc nginx`,
        codeLanguage: "bash"
      }
    ]
  },
  {
    id: "k8s-ingress",
    title: "Kubernetes Ingress 配置",
    description: "配置 Ingress 实现 HTTP/HTTPS 路由",
    category: "kubernetes",
    difficulty: "hard",
    estimatedTime: "45分钟",
    tags: ["k8s", "ingress", "负载均衡"],
    steps: [
      {
        step: 1,
        title: "安装 Ingress Controller",
        content: "部署 NGINX Ingress Controller",
        code: `# 使用 Helm 安装
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm repo update
helm install ingress-nginx ingress-nginx/ingress-nginx \\
  --namespace ingress-nginx \\
  --create-namespace`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "创建 Ingress 资源",
        content: "定义 Ingress 规则",
        code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-app-ingress
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
spec:
  ingressClassName: nginx
  rules:
  - host: myapp.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: myapp-service
            port:
              number: 80`,
        codeLanguage: "yaml"
      },
      {
        step: 3,
        title: "配置 HTTPS",
        content: "使用 TLS 证书",
        code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-app-https
spec:
  ingressClassName: nginx
  tls:
  - hosts:
    - myapp.example.com
    secretName: myapp-tls
  rules:
  - host: myapp.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: myapp-service
            port:
              number: 80`,
        codeLanguage: "yaml"
      }
    ]
  },
  {
    id: "prometheus-setup",
    title: "Prometheus 入门",
    description: "部署 Prometheus 并监控应用",
    category: "monitoring",
    difficulty: "medium",
    estimatedTime: "45分钟",
    tags: ["prometheus", "监控", "时序数据库"],
    steps: [
      {
        step: 1,
        title: "使用 Docker 部署 Prometheus",
        content: "快速搭建 Prometheus 环境",
        code: `mkdir -p prometheus
cat > prometheus/prometheus.yml << 'EOF'
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']
  
  - job_name: 'node-exporter'
    static_configs:
      - targets: ['node-exporter:9100']

  - job_name: 'my-app'
    static_configs:
      - targets: ['app:8080']
EOF

docker run -d \\
  --name prometheus \\
  -p 9090:9090 \\
  -v ./prometheus/prometheus.yml:/etc/prometheus/prometheus.yml \\
  prom/prometheus`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "配置服务发现",
        content: "使用文件服务发现",
        code: `cat > prometheus/file-sd.yml << 'EOF'
- targets:
  - app1:8080
  - app2:8080
  labels:
    env: production
    team: backend
EOF

# prometheus.yml 添加
scrape_configs:
  - job_name: 'file-sd'
    file_sd_configs:
      - files:
        - /etc/prometheus/file-sd.yml
        refresh_interval: 1m`,
        codeLanguage: "yaml"
      },
      {
        step: 3,
        title: "PromQL 基础查询",
        content: "使用 PromQL 查询指标",
        code: `# 查看所有指标
up

# CPU 使用率
100 - (avg by (instance) (irate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)

# 内存使用率
100 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes) * 100

# 请求速率
rate(http_requests_total[5m])

# 聚合计算
sum(rate(http_requests_total[5m])) by (method, status)`,
        codeLanguage: "promql"
      }
    ]
  },
  {
    id: "grafana-setup",
    title: "Grafana 可视化",
    description: "配置 Grafana 仪表盘",
    category: "monitoring",
    difficulty: "easy",
    estimatedTime: "30分钟",
    tags: ["grafana", "可视化", "仪表盘"],
    steps: [
      {
        step: 1,
        title: "部署 Grafana",
        content: "使用 Docker 启动 Grafana",
        code: `mkdir -p grafana/{provisioning/datasources,provisioning/dashboards,dashboards}

docker run -d \\
  --name grafana \\
  -p 3000:3000 \\
  -e GF_SECURITY_ADMIN_PASSWORD=admin \\
  -e GF_USERS_ALLOW_SIGN_UP=false \\
  -v ./grafana/provisioning:/etc/grafana/provisioning \\
  -v ./grafana/dashboards:/var/lib/grafana/dashboards \\
  grafana/grafana`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "配置数据源",
        content: "自动配置 Prometheus 数据源",
        code: `cat > grafana/provisioning/datasources/prometheus.yml << 'EOF'
apiVersion: 1

datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    editable: true
EOF`,
        codeLanguage: "yaml"
      },
      {
        step: 3,
        title: "导入仪表盘",
        content: "使用仪表盘 ID 导入",
        code: `# 通过 API 导入常用仪表盘
# Node Exporter: 1860
# Prometheus: 2

curl -X POST http://admin:admin@localhost:3000/api/dashboards/import \\
  -H "Content-Type: application/json" \\
  -d '{
    "dashboard": {
      "id": null,
      "uid": "node-exporter",
      "title": "Node Exporter Full",
      "tags": ["node-exporter"],
      "timezone": "browser",
      "schemaVersion": 16,
      "version": 0
    },
    "overwrite": true,
    "message": "Imported Node Exporter dashboard"
  }'`,
        codeLanguage: "bash"
      }
    ]
  },
  {
    id: "elk-setup",
    title: "ELK 日志收集",
    description: "搭建 ELK 日志系统",
    category: "monitoring",
    difficulty: "hard",
    estimatedTime: "60分钟",
    tags: ["elk", "elasticsearch", "日志"],
    steps: [
      {
        step: 1,
        title: "部署 ELK Stack",
        content: "使用 Docker Compose 搭建完整 ELK",
        code: `version: '3.8'

services:
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.11.0
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
    ports:
      - "9200:9200"
    volumes:
      - es_data:/usr/share/elasticsearch/data

  logstash:
    image: docker.elastic.co/logstash/logstash:8.11.0
    ports:
      - "5044:5044"
      - "9600:9600"
    volumes:
      - ./logstash/pipeline:/usr/share/logstash/pipeline
    depends_on:
      - elasticsearch

  kibana:
    image: docker.elastic.co/kibana/kibana:8.11.0
    ports:
      - "5601:5601"
    depends_on:
      - elasticsearch

volumes:
  es_data:`,
        codeLanguage: "yaml"
      },
      {
        step: 2,
        title: "配置 Logstash 管道",
        content: "处理 Nginx 日志",
        code: `input {
  beats {
    port => 5044
  }
}

filter {
  grok {
    match => { "message" => "%{IPORHOST:client_ip} - %{DATA:user} \\[%{TIMESTAMP_ISO8601:timestamp}\\] \\"%{WORD:method} %{DATA:path} %{DATA:protocol}\\" %{NUMBER:status:int} %{NUMBER:bytes:int} %{QS:referrer} %{QS:agent}" }
  }
  
  date {
    match => [ "timestamp", "ISO8601" ]
  }
  
  geoip {
    source => "client_ip"
  }
}

output {
  elasticsearch {
    hosts => ["elasticsearch:9200"]
    index => "nginx-logs-%{+YYYY.MM.dd}"
  }
}`,
        codeLanguage: "ruby"
      },
      {
        step: 3,
        title: "配置 Filebeat",
        content: "收集应用日志",
        code: `filebeat.inputs:
- type: log
  enabled: true
  paths:
    - /var/log/nginx/*.log
  fields:
    service: nginx
  fields_under_root: true

output.logstash:
  hosts: ["logstash:5044"]

processors:
  - add_host_metadata:
      when.not.contains.tags: forwarded
  - add_docker_metadata: ~
  - add_kubernetes_metadata: ~`,
        codeLanguage: "yaml"
      }
    ]
  },
  {
    id: "nginx-basics",
    title: "Nginx 基础配置",
    description: "Nginx 核心配置和常用场景",
    category: "webserver",
    difficulty: "easy",
    estimatedTime: "40分钟",
    tags: ["nginx", "web服务器", "反向代理"],
    steps: [
      {
        step: 1,
        title: "安装 Nginx",
        content: "在 Ubuntu 上安装 Nginx",
        code: `sudo apt update
sudo apt install nginx

# 验证安装
nginx -v
sudo systemctl status nginx

# 启动并设置开机自启
sudo systemctl start nginx
sudo systemctl enable nginx`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "配置反向代理",
        content: "将请求转发到后端服务",
        code: `server {
    listen 80;
    server_name example.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # 超时设置
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    location /api {
        proxy_pass http://127.0.0.1:3000;
    }
}`,
        codeLanguage: "nginx"
      },
      {
        step: 3,
        title: "配置负载均衡",
        content: "实现 upstream 负载均衡",
        code: `upstream backend {
    server 192.168.1.10:8080 weight=3;
    server 192.168.1.11:8080 weight=2;
    server 192.168.1.12:8080 backup;
}

server {
    listen 80;
    server_name example.com;

    location / {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}`,
        codeLanguage: "nginx"
      }
    ]
  },
  {
    id: "nginx-ssl",
    title: "Nginx HTTPS 配置",
    description: "配置 SSL/TLS 证书",
    category: "webserver",
    difficulty: "medium",
    estimatedTime: "30分钟",
    tags: ["nginx", "https", "ssl", "tls"],
    steps: [
      {
        step: 1,
        title: "获取 SSL 证书",
        content: "使用 Let us Encrypt 免费证书",
        code: `sudo apt install certbot python3-certbot-nginx

# 获取证书 (需要域名解析到此服务器)
sudo certbot --nginx -d example.com -d www.example.com

# 测试自动续期
sudo certbot renew --dry-run`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "配置 HTTPS",
        content: "完整的 HTTPS 配置",
        code: `server {
    listen 443 ssl http2;
    server_name example.com;

    ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    
    # SSL 配置
    ssl_session_timeout 1d;
    ssl_session_cache shared:SSL:50m;
    ssl_session_tickets off;
    
    # 现代加密套件
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
    ssl_prefer_server_ciphers off;
    
    # HSTS
    add_header Strict-Transport-Security "max-age=63072000" always;

    location / {
        proxy_pass http://127.0.0.1:8080;
    }
}

# HTTP 重定向到 HTTPS
server {
    listen 80;
    server_name example.com;
    return 301 https://$server_name$request_uri;
}`,
        codeLanguage: "nginx"
      }
    ]
  },
  {
    id: "mysql-docker",
    title: "MySQL Docker 部署",
    description: "使用 Docker 快速部署 MySQL",
    category: "database",
    difficulty: "easy",
    estimatedTime: "25分钟",
    tags: ["mysql", "docker", "数据库"],
    steps: [
      {
        step: 1,
        title: "启动 MySQL 容器",
        content: "运行 MySQL 容器并配置数据持久化",
        code: `mkdir -p mysql/{data,conf,logs}

docker run -d \\
  --name mysql8 \\
  -p 3306:3306 \\
  -e MYSQL_ROOT_PASSWORD=your_password \\
  -e MYSQL_DATABASE=myapp \\
  -e MYSQL_USER=appuser \\
  -e MYSQL_PASSWORD=app_password \\
  -v ./mysql/data:/var/lib/mysql \\
  -v ./mysql/conf:/etc/mysql/conf.d \\
  -v ./mysql/logs:/var/log/mysql \\
  mysql:8.0`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "配置 MySQL",
        content: "创建自定义配置文件",
        code: `cat > mysql/conf/custom.cnf << 'EOF'
[mysqld]
# 字符集
character-set-server=utf8mb4
collation-server=utf8mb4_unicode_ci

# 日志
slow_query_log=1
slow_query_log_file=/var/log/mysql/slow.log
long_query_time=2

# 连接数
max_connections=200

# 缓存
innodb_buffer_pool_size=1G

[client]
default-character-set=utf8mb4
EOF`,
        codeLanguage: "ini"
      },
      {
        step: 3,
        title: "连接和使用 MySQL",
        content: "连接 MySQL 并创建数据库",
        code: `# 使用 docker exec 连接
docker exec -it mysql8 mysql -uroot -p

# 或使用客户端连接
mysql -h 127.0.0.1 -P 3306 -uroot -p

# 创建数据库
CREATE DATABASE myapp_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# 创建用户并授权
CREATE USER 'appuser'@'%' IDENTIFIED BY 'app_password';
GRANT ALL PRIVILEGES ON myapp_db.* TO 'appuser'@'%';
FLUSH PRIVILEGES;`,
        codeLanguage: "sql"
      }
    ]
  },
  {
    id: "redis-cluster",
    title: "Redis 集群部署",
    description: "搭建 Redis 哨兵和集群",
    category: "database",
    difficulty: "hard",
    estimatedTime: "60分钟",
    tags: ["redis", "集群", "缓存"],
    steps: [
      {
        step: 1,
        title: "Redis 主从复制",
        content: "配置主从复制",
        code: `# 主节点配置 redis.conf
bind 0.0.0.0
port 6379
requirepass your_master_password
masterauth your_master_password

# 从节点配置
bind 0.0.0.0
port 6379
requirepass your_master_password
masterauth your_master_password
replicaof 192.168.1.10 6379`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "Redis 哨兵配置",
        content: "配置哨兵实现自动故障转移",
        code: `cat > sentinel.conf << 'EOF'
port 26379
sentinel monitor mymaster 192.168.1.10 6379 2
sentinel auth-pass mymaster your_master_password
sentinel down-after-milliseconds mymaster 5000
sentinel failover-timeout mymaster 180000
sentinel parallel-syncs mymaster 1
EOF

# 启动哨兵
redis-sentinel sentinel.conf`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "Redis Cluster 模式",
        content: "创建 Redis 集群",
        code: `# 准备 6 个节点配置
# 节点端口: 7001-7006

# 创建集群
redis-cli --cluster create 192.168.1.10:7001 192.168.1.10:7002 \\
  192.168.1.11:7001 192.168.1.11:7002 \\
  192.168.1.12:7001 192.168.1.12:7002 \\
  --cluster-replicas 1

# 连接集群
redis-cli -c -p 7001

# 验证集群状态
cluster info
cluster nodes`,
        codeLanguage: "bash"
      }
    ]
  },
  {
    id: "postgres-backup",
    title: "PostgreSQL 备份恢复",
    description: "PostgreSQL 数据备份和恢复策略",
    category: "database",
    difficulty: "medium",
    estimatedTime: "40分钟",
    tags: ["postgresql", "备份", "恢复"],
    steps: [
      {
        step: 1,
        title: "SQL 转储备份",
        content: "使用 pg_dump 导出数据",
        code: `# 导出整个数据库
pg_dump -h localhost -U postgres -Fc mydb > mydb.backup

# 导出纯 SQL 文本
pg_dump -h localhost -U postgres -d mydb > mydb.sql

# 导出指定表
pg_dump -h localhost -U postgres -t users -t orders mydb > tables.sql

# 压缩备份
pg_dump -h localhost -U postgres mydb | gzip > mydb.sql.gz`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "恢复数据库",
        content: "使用 pg_restore 恢复",
        code: `# 恢复自定义格式备份
pg_restore -h localhost -U postgres -d mydb mydb.backup

# 恢复 SQL 文件
psql -h localhost -U postgres -d mydb < mydb.sql

# 解压并恢复
gunzip -c mydb.sql.gz | psql -h localhost -U postgres -d mydb

# 创建新数据库并恢复
createdb -h localhost -U postgres newdb
pg_restore -h localhost -U postgres -d newdb mydb.backup`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "自动备份脚本",
        content: "设置定时备份",
        code: `#!/bin/bash
BACKUP_DIR="/backup/postgres"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="mydb"
DB_USER="postgres"

mkdir -p $BACKUP_DIR

# 执行备份
pg_dump -h localhost -U $DB_USER -Fc $DB_NAME > "$BACKUP_DIR/\${DB_NAME}_\${DATE}.backup"

# 删除 7 天前的备份
find $BACKUP_DIR -name "*.backup" -mtime +7 -delete

# 可选: 上传到 S3
aws s3 cp "$BACKUP_DIR/\${DB_NAME}_\${DATE}.backup" s3://your-bucket/backups/`,
        codeLanguage: "bash"
      }
    ]
  },
  {
    id: "jenkins-pipeline",
    title: "Jenkins Pipeline",
    description: "编写 Jenkinsfile 构建流水线",
    category: "cicd",
    difficulty: "medium",
    estimatedTime: "50分钟",
    tags: ["jenkins", "ci", "pipeline"],
    steps: [
      {
        step: 1,
        title: "Jenkinsfile 基础",
        content: "创建声明式流水线",
        code: `pipeline {
    agent any
    
    environment {
        DOCKER_IMAGE = 'myapp'
        DOCKER_REGISTRY = 'registry.example.com'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Build') {
            steps {
                sh 'npm install'
                sh 'npm run build'
            }
        }
        
        stage('Test') {
            steps {
                sh 'npm test'
            }
            post {
                always {
                    junit '**/test-results/*.xml'
                }
            }
        }
        
        stage('Docker Build') {
            steps {
                sh """
                    docker build -t $DOCKER_IMAGE:$BUILD_NUMBER .
                    docker tag $DOCKER_IMAGE:$BUILD_NUMBER $DOCKER_IMAGE:latest
                """
            }
        }
        
        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                sh "docker push $DOCKER_IMAGE:$BUILD_NUMBER"
                sh "kubectl set image deployment/myapp myapp=$DOCKER_IMAGE:$BUILD_NUMBER"
            }
        }
    }
    
    post {
        always {
            cleanWs()
        }
        success {
            echo 'Build successful!'
        }
        failure {
            echo 'Build failed!'
        }
    }
}`,
        codeLanguage: "groovy"
      },
      {
        step: 2,
        title: "使用共享库",
        content: "创建可复用的 Pipeline 库",
        code: `// vars/buildJava.groovy
def call(String version = '17') {
    pipeline {
        stages {
            stage('Build') {
                steps {
                    sh "java -version"
                    sh "./gradlew build"
                }
            }
        }
    }
}

// vars/deploy.groovy
def call(String env) {
    sh "kubectl config use-context \${env}"
    sh "kubectl apply -f k8s/"
}

// Jenkinsfile 中使用
@Library('shared-library') _

buildJava()
deploy('production')`,
        codeLanguage: "groovy"
      }
    ]
  },
  {
    id: "gitlab-ci",
    title: "GitLab CI/CD",
    description: "配置 GitLab CI/CD 流水线",
    category: "cicd",
    difficulty: "medium",
    estimatedTime: "45分钟",
    tags: ["gitlab", "ci", "cd"],
    steps: [
      {
        step: 1,
        title: "基础 .gitlab-ci.yml",
        content: "创建 GitLab CI 配置文件",
        code: `stages:
  - build
  - test
  - deploy

variables:
  DOCKER_DRIVER: overlay2

build:
  stage: build
  image: docker:24
  services:
    - docker:24-dind
  script:
    - docker login -u $CI_REGISTRY_USER -p $CI_REGISTRY_PASSWORD $CI_REGISTRY
    - docker build -t $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA .
    - docker push $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA

test:unit:
  stage: test
  image: node:18
  script:
    - npm ci
    - npm run test:unit
  artifacts:
    reports:
      junit: test-results.xml

test:integration:
  stage: test
  image: node:18
  services:
    - postgres:15
    - redis:7
  script:
    - npm ci
    - npm run test:integration

deploy:
  stage: deploy
  script:
    - kubectl config use-context production
    - kubectl set image deployment/myapp myapp=$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
  only:
    - main`,
        codeLanguage: "yaml"
      },
      {
        step: 2,
        title: "使用 Cache 加速",
        content: "缓存依赖提高构建速度",
        code: `cache:
  key: \${CI_COMMIT_REF_SLUG}
  paths:
    - node_modules/
    - .gradle/caches/
    - .npm/

build:
  stage: build
  cache:
    key: build-cache
    paths:
      - dist/
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/
    expire_in: 1 hour`,
        codeLanguage: "yaml"
      },
      {
        step: 3,
        title: "Dagger 部署",
        content: "配置 Dagger 部署阶段",
        code: `deploy:staging:
  stage: deploy
  image: dagger/dagger:v0.9.0
  script:
    - |
      dagger run \\
        --mount=type=cache,id=npm,target=/root/.npm \\
        --mount=type=cache,id=cache,target=/root/.cache \\
        do deploy \\
        --env=staging \\
        --image=$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
  environment:
    name: staging
    url: https://staging.example.com
  only:
    - develop`,
        codeLanguage: "yaml"
      }
    ]
  },
  {
    id: "github-actions",
    title: "GitHub Actions",
    description: "配置 GitHub Actions 工作流",
    category: "cicd",
    difficulty: "easy",
    estimatedTime: "35分钟",
    tags: ["github", "actions", "ci"],
    steps: [
      {
        step: 1,
        title: "创建工作流",
        content: "配置基础 CI 工作流",
        code: `name: CI

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build`,
        codeLanguage: "yaml"
      },
      {
        step: 2,
        title: "部署到服务器",
        content: "使用 SSH 部署",
        code: `name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup SSH
        uses: webfactory/ssh-agent@v0.8.0
        with:
          ssh-private-key: \${{ secrets.SSH_PRIVATE_KEY }}
      
      - name: Deploy to server
        run: |
          ssh -o StrictHostKeyChecking=no user@server "
            cd /var/www/myapp
            git pull origin main
            docker-compose up -d --build
          "`,
        codeLanguage: "yaml"
      }
    ]
  },
  {
    id: "rabbitmq-docker",
    title: "RabbitMQ 部署",
    description: "使用 Docker 部署 RabbitMQ",
    category: "mq",
    difficulty: "easy",
    estimatedTime: "30分钟",
    tags: ["rabbitmq", "mq", "docker"],
    steps: [
      {
        step: 1,
        title: "启动 RabbitMQ",
        content: "运行 RabbitMQ 容器",
        code: `docker run -d \\
  --name rabbitmq \\
  -p 5672:5672 \\
  -p 15672:15672 \\
  -e RABBITMQ_DEFAULT_USER=admin \\
  -e RABBITMQ_DEFAULT_PASS=your_password \\
  rabbitmq:3.12-management`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "管理界面",
        content: "访问 RabbitMQ 管理界面",
        code: `# 管理界面地址
http://localhost:15672

# 创建用户和虚拟主机
rabbitmqctl add_user username password
rabbitmqctl add_vhost /myvhost
rabbitmqctl set_permissions -p /myvhost username ".*" ".*" ".*"

# 查看状态
rabbitmqctl status`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "Python 生产者/消费者",
        content: "编写简单的生产者消费者",
        code: `# 安装 pika
pip install pika

# 生产者
import pika

connection = pika.BlockingConnection(
    pika.ConnectionParameters('localhost')
)
channel = connection.channel()

channel.queue_declare(queue='hello')

channel.basic_publish(
    exchange='',
    routing_key='hello',
    body='Hello World!'
)

connection.close()

# 消费者
def callback(ch, method, properties, body):
    print(f"Received: {body}")

channel.basic_consume(queue='hello', on_message_callback=callback)
channel.start_consuming()`,
        codeLanguage: "python"
      }
    ]
  },
  {
    id: "kafka-cluster",
    title: "Kafka 集群部署",
    description: "搭建 Kafka 集群",
    category: "mq",
    difficulty: "hard",
    estimatedTime: "60分钟",
    tags: ["kafka", "集群", "消息队列"],
    steps: [
      {
        step: 1,
        title: "Docker Compose 集群",
        content: "使用 Docker Compose 搭建 Kafka 集群",
        code: `version: '3.8'

services:
  zookeeper:
    image: confluentinc/cp-zookeeper:7.5.0
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000

  kafka1:
    image: confluentinc/cp-kafka:7.5.0
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://kafka1:29092,PLAINTEXT_HOST://localhost:9092
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: PLAINTEXT:PLAINTEXT,PLAINTEXT_HOST:PLAINTEXT
      KAFKA_INTER_BROKER_LISTENER_NAME: PLAINTEXT
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1

  kafka2:
    image: confluentinc/cp-kafka:7.5.0
    depends_on:
      - zookeeper
    ports:
      - "9093:9092"
    environment:
      KAFKA_BROKER_ID: 2
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://kafka2:29092,PLAINTEXT_HOST://localhost:9093`,
        codeLanguage: "yaml"
      },
      {
        step: 2,
        title: "创建 Topic",
        content: "管理 Kafka Topic",
        code: `# 创建 topic
docker exec kafka1 kafka-topics \\
  --create \\
  --topic my-topic \\
  --bootstrap-server localhost:9092 \\
  --partitions 3 \\
  --replication-factor 1

# 查看 topic
docker exec kafka1 kafka-topics \\
  --list \\
  --bootstrap-server localhost:9092

# 查看 topic 详情
docker exec kafka1 kafka-topics \\
  --describe \\
  --topic my-topic \\
  --bootstrap-server localhost:9092`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "生产者和消费者",
        content: "使用命令行工具测试",
        code: `# 生产消息
docker exec -it kafka1 kafka-console-producer \\
  --topic my-topic \\
  --bootstrap-server localhost:9092

# 消费消息
docker exec -it kafka1 kafka-console-consumer \\
  --topic my-topic \\
  --from-beginning \\
  --bootstrap-server localhost:9092

# 消费特定分区的消息
docker exec -it kafka1 kafka-console-consumer \\
  --topic my-topic \\
  --partition 0 \\
  --from-beginning \\
  --bootstrap-server localhost:9092`,
        codeLanguage: "bash"
      }
    ]
  },
  {
    id: "certbot-ssl",
    title: "Certbot HTTPS 证书",
    description: "使用 Certbot 获取 SSL 证书",
    category: "security",
    difficulty: "easy",
    estimatedTime: "25分钟",
    tags: ["ssl", "https", "certbot", "letsencrypt"],
    steps: [
      {
        step: 1,
        title: "安装 Certbot",
        content: "安装 Let us Encrypt 客户端",
        code: `# Ubuntu/Debian
sudo apt update
sudo apt install certbot python3-certbot-nginx

# 验证安装
certbot --version

# 或使用 snap
sudo snap install --classic certbot
sudo ln -s /snap/bin/certbot /usr/bin/certbot`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "获取证书",
        content: "为域名获取 SSL 证书",
        code: `# Nginx 插件 (自动配置)
sudo certbot --nginx -d example.com -d www.example.com

# 独立模式 (不修改 Nginx 配置)
sudo certbot certonly --standalone -d example.com -d www.example.com

# 手动验证
sudo certbot certonly --manual -d example.com`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "配置自动续期",
        content: "设置证书自动续期",
        code: `# 测试续期
sudo certbot renew --dry-run

# 添加 cron 任务
sudo crontab -e

# 每天凌晨 3 点检查续期
0 3 * * * certbot renew --quiet --deploy-hook "nginx -s reload"`,
        codeLanguage: "bash"
      }
    ]
  },
  {
    id: "fail2ban",
    title: "Fail2ban 防攻击",
    description: "配置 Fail2ban 防止暴力破解",
    category: "security",
    difficulty: "medium",
    estimatedTime: "35分钟",
    tags: ["fail2ban", "安全", "防火墙"],
    steps: [
      {
        step: 1,
        title: "安装 Fail2ban",
        content: "安装 Fail2ban",
        code: `# Ubuntu/Debian
sudo apt update
sudo apt install fail2ban

# 启动服务
sudo systemctl start fail2ban
sudo systemctl enable fail2ban

# 查看状态
sudo fail2ban-client status`,
        codeLanguage: "bash"
      },
      {
        step: 2,
        title: "配置 SSH 防护",
        content: "防护 SSH 暴力破解",
        code: `cat > /etc/fail2ban/jail.local << 'EOF'
[sshd]
enabled = true
port = ssh
filter = sshd
logpath = /var/log/auth.log
maxretry = 3
bantime = 3600
findtime = 600
backend = auto

[sshd-ddos]
enabled = true
port = ssh
filter = sshd-ddos
logpath = /var/log/auth.log
maxretry = 6
bantime = 3600
findtime = 600
EOF

# 重启生效
sudo systemctl restart fail2ban`,
        codeLanguage: "bash"
      },
      {
        step: 3,
        title: "配置 Nginx 防护",
        content: "防护 Web 攻击",
        code: `cat >> /etc/fail2ban/jail.local << 'EOF'

[nginx-http-auth]
enabled = true
port = http,https
filter = nginx-http-auth
logpath = /var/log/nginx/error.log
maxretry = 5

[nginx-nohome]
enabled = true
port = http,https
filter = nginx-nohome
logpath = /var/log/nginx/access.log
maxretry = 2

[nginx-badbots]
enabled = true
port = http,https
filter = nginx-badbots
logpath = /var/log/nginx/access.log
maxretry = 2
EOF

# 测试配置
sudo fail2ban-client reload
sudo fail2ban-client status`,
        codeLanguage: "bash"
      }
    ]
  }
];