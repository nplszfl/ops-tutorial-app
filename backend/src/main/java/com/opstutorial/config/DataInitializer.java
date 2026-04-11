package com.opstutorial.config;

import com.opstutorial.entity.Tutorial;
import com.opstutorial.repository.TutorialRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    
    private final TutorialRepository tutorialRepository;
    private final ObjectMapper objectMapper;
    
    @Override
    public void run(String... args) {
        if (tutorialRepository.count() > 0) {
            log.info("数据已存在，跳过初始化");
            return;
        }
        
        List<Tutorial> tutorials = List.of(
            createTutorial("Docker 基础入门", "从零开始学习Docker基本概念和命令", "docker", Tutorial.Difficulty.easy, "30分钟",
                "docker,基础,入门",
                List.of(
                    step(1, "安装 Docker", "在 Ubuntu/Debian 系统上安装 Docker Engine", 
                        "sudo apt update\nsudo apt install -y apt-transport-https ca-certificates curl gnupg lsb-release\n\n# 添加 Docker GPG 密钥\ncurl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg\n\n# 添加 Docker APT 源\necho \"deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable\" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null\n\n# 安装 Docker\nsudo apt update\nsudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin", "bash"),
                    step(2, "启动并验证 Docker", "启动 Docker 服务并运行第一个容器",
                        "# 启动 Docker 服务\nsudo systemctl start docker\nsudo systemctl enable docker\n\n# 验证 Docker 安装\ndocker --version\ndocker run hello-world", "bash"),
                    step(3, "Docker 常用命令", "掌握日常使用的 Docker 命令",
                        "# 镜像操作\ndocker images                    # 查看本地镜像\ndocker pull nginx:latest        # 拉取镜像\ndocker rmi <image_id>           # 删除镜像\n\n# 容器操作\ndocker ps -a                    # 查看所有容器\ndocker run -d --name mynginx nginx  # 后台运行容器\ndocker stop <container_id>      # 停止容器\ndocker rm <container_id>        # 删除容器\n\n# 查看日志\ndocker logs -f <container_id>\n\n# 进入容器\ndocker exec -it <container_id> /bin/bash", "bash")
                )),
            createTutorial("Docker Compose 部署", "使用 Docker Compose 管理多容器应用", "docker", Tutorial.Difficulty.medium, "45分钟",
                "docker,compose,编排",
                List.of(
                    step(1, "安装 Docker Compose", "安装 Docker Compose V2",
                        "# 方法1: 作为 Docker 插件安装 (Docker V24+ 已包含)\ndocker compose version\n\n# 方法2: 独立安装\nsudo curl -L \"https://github.com/docker/compose/releases/download/v2.24.0/docker-compose-$(uname -s)-$(uname -m)\" -o /usr/local/bin/docker-compose\nsudo chmod +x /usr/local/bin/docker-compose", "bash"),
                    step(2, "编写 docker-compose.yml", "创建一个 WordPress 栈配置",
                        "version: '3.8'\n\nservices:\n  db:\n    image: mysql:8.0\n    restart: always\n    environment:\n      MYSQL_ROOT_PASSWORD: wordpress\n      MYSQL_DATABASE: wordpress\n      MYSQL_USER: wordpress\n      MYSQL_PASSWORD: wordpress\n    volumes:\n      - db_data:/var/lib/mysql\n\n  wordpress:\n    image: wordpress:latest\n    restart: always\n    ports:\n      - \"8080:80\"\n    environment:\n      WORDPRESS_DB_HOST: db\n      WORDPRESS_DB_USER: wordpress\n      WORDPRESS_DB_PASSWORD: wordpress\n      WORDPRESS_DB_NAME: wordpress\n    volumes:\n      - wp_data:/var/www/html\n    depends_on:\n      - db\n\nvolumes:\n  db_data:\n  wp_data:", "yaml"),
                    step(3, "启动和管理服务", "使用 Docker Compose 管理应用栈",
                        "# 启动服务\ndocker compose up -d\n\n# 查看服务状态\ndocker compose ps\n\n# 查看日志\ndocker compose logs -f\n\n# 停止服务\ndocker compose down\n\n# 重新构建并启动\ndocker compose up -d --build", "bash")
                )),
            createTutorial("Kubernetes 基础", "Kubernetes 核心概念和基本操作", "kubernetes", Tutorial.Difficulty.medium, "60分钟",
                "k8s,kubernetes,入门",
                List.of(
                    step(1, "安装 Minikube", "在本地搭建 Kubernetes 环境",
                        "# 安装 kubectl\ncurl -LO \"https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl\"\nchmod +x kubectl\nsudo mv kubectl /usr/local/bin/\n\n# 安装 Minikube\ncurl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64\nsudo install minikube-linux-amd64 /usr/local/bin/minikube\n\n# 启动 Minikube\nminikube start --driver=docker\nminikube status", "bash"),
                    step(2, "部署第一个应用", "创建 Deployment 并暴露服务",
                        "# 创建 Deployment\nkubectl create deployment nginx --image=nginx\n\n# 扩缩容\nkubectl scale deployment nginx --replicas=3\n\n# 暴露服务\nkubectl expose deployment nginx --port=80 --type=NodePort\n\n# 查看 Pod 状态\nkubectl get pods -o wide\n\n# 查看服务\nkubectl get svc\n\n# 访问应用\nminikube service nginx", "bash"),
                    step(3, "使用 kubectl 管理资源", "常用 kubectl 命令",
                        "# 查看资源\nkubectl get nodes\nkubectl get pods\nkubectl get deployments\nkubectl get svc\n\n# 查看详情\nkubectl describe pod <pod-name>\n\n# 查看日志\nkubectl logs <pod-name>\nkubectl logs -f <pod-name>\n\n# 进入容器\nkubectl exec -it <pod-name> -- /bin/bash\n\n# 删除资源\nkubectl delete deployment nginx", "bash")
                )),
            createTutorial("Prometheus 入门", "部署 Prometheus 并监控应用", "monitoring", Tutorial.Difficulty.medium, "45分钟",
                "prometheus,监控,时序数据库",
                List.of(
                    step(1, "使用 Docker 部署 Prometheus", "快速搭建 Prometheus 环境",
                        "mkdir -p prometheus\ncat > prometheus/prometheus.yml << 'EOF'\nglobal:\n  scrape_interval: 15s\n\nscrape_configs:\n  - job_name: 'prometheus'\n    static_configs:\n      - targets: ['localhost:9090']\n  - job_name: 'node-exporter'\n    static_configs:\n      - targets: ['node-exporter:9100']\nEOF\n\ndocker run -d \\\n  --name prometheus \\\n  -p 9090:9090 \\\n  -v ./prometheus/prometheus.yml:/etc/prometheus/prometheus.yml \\\n  prom/prometheus", "bash"),
                    step(2, "配置服务发现", "使用文件服务发现",
                        "cat > prometheus/file-sd.yml << 'EOF'\n- targets:\n  - app1:8080\n  - app2:8080\n  labels:\n    env: production\n    team: backend\nEOF\n\n# prometheus.yml 添加\nscrape_configs:\n  - job_name: 'file-sd'\n    file_sd_configs:\n      - files:\n        - /etc/prometheus/file-sd.yml\n        refresh_interval: 1m", "yaml"),
                    step(3, "PromQL 基础查询", "使用 PromQL 查询指标",
                        "# 查看所有指标\nup\n\n# CPU 使用率\n100 - (avg by (instance) (irate(node_cpu_seconds_total{mode=\"idle\"}[5m])) * 100)\n\n# 内存使用率\n100 - (node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes) * 100\n\n# 请求速率\nrate(http_requests_total[5m])\n\n# 聚合计算\nsum(rate(http_requests_total[5m])) by (method, status)", "promql")
                )),
            createTutorial("Nginx 基础配置", "Nginx 核心配置和常用场景", "webserver", Tutorial.Difficulty.easy, "40分钟",
                "nginx,web服务器,反向代理",
                List.of(
                    step(1, "安装 Nginx", "在 Ubuntu 上安装 Nginx",
                        "sudo apt update\nsudo apt install nginx\n\n# 验证安装\nnginx -v\nsudo systemctl status nginx\n\n# 启动并设置开机自启\nsudo systemctl start nginx\nsudo systemctl enable nginx", "bash"),
                    step(2, "配置反向代理", "将请求转发到后端服务",
                        "server {\n    listen 80;\n    server_name example.com;\n\n    location / {\n        proxy_pass http://127.0.0.1:8080;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n    \n    location /api {\n        proxy_pass http://127.0.0.1:3000;\n    }\n}", "nginx"),
                    step(3, "配置负载均衡", "实现 upstream 负载均衡",
                        "upstream backend {\n    server 192.168.1.10:8080 weight=3;\n    server 192.168.1.11:8080 weight=2;\n    server 192.168.1.12:8080 backup;\n}\n\nserver {\n    listen 80;\n    server_name example.com;\n\n    location / {\n        proxy_pass http://backend;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n    }\n}", "nginx")
                )),
            createTutorial("MySQL Docker 部署", "使用 Docker 快速部署 MySQL", "database", Tutorial.Difficulty.easy, "25分钟",
                "mysql,docker,数据库",
                List.of(
                    step(1, "启动 MySQL 容器", "运行 MySQL 容器并配置数据持久化",
                        "mkdir -p mysql/{data,conf,logs}\n\ndocker run -d \\\n  --name mysql8 \\\n  -p 3306:3306 \\\n  -e MYSQL_ROOT_PASSWORD=your_password \\\n  -e MYSQL_DATABASE=myapp \\\n  -e MYSQL_USER=appuser \\\n  -e MYSQL_PASSWORD=app_password \\\n  -v ./mysql/data:/var/lib/mysql \\\n  -v ./mysql/conf:/etc/mysql/conf.d \\\n  mysql:8.0", "bash"),
                    step(2, "配置 MySQL", "创建自定义配置文件",
                        "cat > mysql/conf/custom.cnf << 'EOF'\n[mysqld]\n# 字符集\ncharacter-set-server=utf8mb4\ncollation-server=utf8mb4_unicode_ci\n\n# 日志\nslow_query_log=1\nslow_query_log_file=/var/log/mysql/slow.log\nlong_query_time=2\n\n# 连接数\nmax_connections=200\n\n# 缓存\ninnodb_buffer_pool_size=1G\n\n[client]\ndefault-character-set=utf8mb4\nEOF", "ini"),
                    step(3, "连接和使用 MySQL", "连接 MySQL 并创建数据库",
                        "# 使用 docker exec 连接\ndocker exec -it mysql8 mysql -uroot -p\n\n# 创建数据库\nCREATE DATABASE myapp_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;\n\n# 创建用户并授权\nCREATE USER 'appuser'@'%' IDENTIFIED BY 'app_password';\nGRANT ALL PRIVILEGES ON myapp_db.* TO 'appuser'@'%';\nFLUSH PRIVILEGES;", "sql")
                )),
            createTutorial("Jenkins Pipeline", "编写 Jenkinsfile 构建流水线", "cicd", Tutorial.Difficulty.medium, "50分钟",
                "jenkins,ci,pipeline",
                List.of(
                    step(1, "Jenkinsfile 基础", "创建声明式流水线",
                        "pipeline {\n    agent any\n    \n    environment {\n        DOCKER_IMAGE = 'myapp'\n        DOCKER_REGISTRY = 'registry.example.com'\n    }\n    \n    stages {\n        stage('Checkout') {\n            steps {\n                checkout scm\n            }\n        }\n        \n        stage('Build') {\n            steps {\n                sh 'npm install'\n                sh 'npm run build'\n            }\n        }\n        \n        stage('Test') {\n            steps {\n                sh 'npm test'\n            }\n            post {\n                always {\n                    junit '**/test-results/*.xml'\n                }\n            }\n        }\n        \n        stage('Deploy') {\n            when {\n                branch 'main'\n            }\n            steps {\n                sh \"kubectl set image deployment/myapp myapp=$DOCKER_IMAGE:$BUILD_NUMBER\"\n            }\n        }\n    }\n}", "groovy"),
                    step(2, "使用共享库", "创建可复用的 Pipeline 库",
                        "// vars/buildJava.groovy\ndef call(String version = '17') {\n    pipeline {\n        stages {\n            stage('Build') {\n                steps {\n                    sh \"java -version\"\n                    sh \"./gradlew build\"\n                }\n            }\n        }\n    }\n}\n\n// Jenkinsfile 中使用\n@Library('shared-library') _\n\nbuildJava()", "groovy")
                )),
            createTutorial("RabbitMQ 部署", "使用 Docker 部署 RabbitMQ", "mq", Tutorial.Difficulty.easy, "30分钟",
                "rabbitmq,mq,docker",
                List.of(
                    step(1, "启动 RabbitMQ", "运行 RabbitMQ 容器",
                        "docker run -d \\\n  --name rabbitmq \\\n  -p 5672:5672 \\\n  -p 15672:15672 \\\n  -e RABBITMQ_DEFAULT_USER=admin \\\n  -e RABBITMQ_DEFAULT_PASS=your_password \\\n  rabbitmq:3.12-management", "bash"),
                    step(2, "管理界面", "访问 RabbitMQ 管理界面",
                        "# 管理界面地址\nhttp://localhost:15672\n\n# 创建用户和虚拟主机\nrabbitmqctl add_user username password\nrabbitmqctl add_vhost /myvhost\nrabbitmqctl set_permissions -p /myvhost username \".*\" \".*\" \".*\"\n\n# 查看状态\nrabbitmqctl status", "bash"),
                    step(3, "Python 生产者/消费者", "编写简单的生产者消费者",
                        "# 安装 pika\npip install pika\n\n# 生产者\nimport pika\nconnection = pika.BlockingConnection(\n    pika.ConnectionParameters('localhost')\n)\nchannel = connection.channel()\nchannel.queue_declare(queue='hello')\nchannel.basic_publish(\n    exchange='',\n    routing_key='hello',\n    body='Hello World!'\n)\nconnection.close()\n\n# 消费者\ndef callback(ch, method, properties, body):\n    print(f\"Received: {body}\")\nchannel.basic_consume(queue='hello', on_message_callback=callback)\nchannel.start_consuming()", "python")
                )),
            createTutorial("Certbot HTTPS 证书", "使用 Certbot 获取 SSL 证书", "security", Tutorial.Difficulty.easy, "25分钟",
                "ssl,https,certbot,letsencrypt",
                List.of(
                    step(1, "安装 Certbot", "安装 Let's Encrypt 客户端",
                        "# Ubuntu/Debian\nsudo apt update\nsudo apt install certbot python3-certbot-nginx\n\n# 验证安装\ncertbot --version\n\n# 或使用 snap\nsudo snap install --classic certbot\nsudo ln -s /snap/bin/certbot /usr/bin/certbot", "bash"),
                    step(2, "获取证书", "为域名获取 SSL 证书",
                        "# Nginx 插件 (自动配置)\nsudo certbot --nginx -d example.com -d www.example.com\n\n# 独立模式 (不修改 Nginx 配置)\nsudo certbot certonly --standalone -d example.com -d www.example.com\n\n# 手动验证\nsudo certbot certonly --manual -d example.com", "bash"),
                    step(3, "配置自动续期", "设置证书自动续期",
                        "# 测试续期\nsudo certbot renew --dry-run\n\n# 添加 cron 任务\nsudo crontab -e\n\n# 每天凌晨 3 点检查续期\n0 3 * * * certbot renew --quiet --deploy-hook \"nginx -s reload\"", "bash")
                )),
            createTutorial("GitHub Actions", "配置 GitHub Actions 工作流", "cicd", Tutorial.Difficulty.easy, "35分钟",
                "github,actions,ci",
                List.of(
                    step(1, "创建工作流", "配置基础 CI 工作流",
                        "name: CI\n\non:\n  push:\n    branches: [main, develop]\n  pull_request:\n    branches: [main]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Setup Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      \n      - name: Install dependencies\n        run: npm ci\n      \n      - name: Run tests\n        run: npm test\n      \n      - name: Build\n        run: npm run build", "yaml"),
                    step(2, "部署到服务器", "使用 SSH 部署",
                        "name: Deploy\n\non:\n  push:\n    branches: [main]\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Setup SSH\n        uses: webfactory/ssh-agent@v0.8.0\n        with:\n          ssh-private-key: ${{ secrets.SSH_PRIVATE_KEY }}\n      \n      - name: Deploy to server\n        run: |\n          ssh -o StrictHostKeyChecking=no user@server \"\n            cd /var/www/myapp\n            git pull origin main\n            docker-compose up -d --build\n          \"", "yaml")
                ))
        );
        
        tutorialRepository.saveAll(tutorials);
        log.info("初始化了 {} 条教程数据", tutorials.size());
    }
    
    private Tutorial createTutorial(String title, String description, String category, 
            Tutorial.Difficulty difficulty, String estimatedTime, String tags, List<Map<String, Object>> steps) {
        Tutorial t = new Tutorial();
        t.setTitle(title);
        t.setDescription(description);
        t.setCategory(category);
        t.setDifficulty(difficulty);
        t.setEstimatedTime(estimatedTime);
        t.setTags(tags);
        try {
            t.setStepsJson(objectMapper.writeValueAsString(steps));
        } catch (Exception e) {
            log.error("序列化步骤失败", e);
        }
        return t;
    }
    
    private Map<String, Object> step(int stepNum, String title, String content, String code, String codeLanguage) {
        return Map.of(
            "step", stepNum,
            "title", title,
            "content", content,
            "code", code != null ? code : "",
            "codeLanguage", codeLanguage != null ? codeLanguage : "bash"
        );
    }
}