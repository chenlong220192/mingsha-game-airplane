.PHONY: help build clean dev start install

help: ## 显示帮助信息
	@echo "可用的命令:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## 安装依赖
	@echo "安装项目依赖..."
	@npm install

build: ## 构建项目
	@echo "构建项目..."
	@npm run build
	@echo "✅ 构建完成，dist目录已生成"
	@echo "📁 文件列表:"
	@ls -la dist/

clean: ## 清理构建文件
	@echo "清理构建文件..."
	@npm run clean

dev: ## 启动开发服务器
	@echo "启动开发服务器..."
	@npm run dev

start: ## 构建并启动项目
	@echo "构建并启动项目..."
	@npm run start

test: ## 运行测试
	@echo "运行测试..."
	@echo "打开 test.html 进行模块测试"
	@echo "或使用 make test-server 启动测试服务器"

lint: ## 代码检查
	@echo "代码检查..."
	@echo "当前项目暂无lint配置"

test-server: ## 启动测试服务器
	@echo "启动测试服务器..."
	@python3 -m http.server 8001
	@echo "测试页面: http://localhost:8001/test.html"

docs: ## 查看项目文档
	@echo "项目文档:"
	@echo "  README.md        - 项目主文档"
	@echo "  PROJECT.md       - 技术架构文档"
	@echo "  QUICKSTART.md    - 快速开始指南"
	@echo "  GAME_MECHANICS.md - 游戏机制配置指南"
	@echo ""
	@echo "使用以下命令查看文档:"
	@echo "  cat README.md"
	@echo "  cat PROJECT.md"
	@echo "  cat QUICKSTART.md"
	@echo "  cat GAME_MECHANICS.md"

format: ## 代码格式化
	@echo "代码格式化..."
	@echo "当前项目暂无格式化配置"

.DEFAULT_GOAL := help
