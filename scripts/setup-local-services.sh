#!/bin/bash
set -e

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

COMMAND="${1:-up}"

case "$COMMAND" in
  up)
    echo -e "${GREEN}Starting local services...${NC}"
    docker compose -f packages/server/docker-compose.yml up -d

    echo -e "${YELLOW}Waiting for Postgres to be ready...${NC}"
    for i in $(seq 1 30); do
      if docker compose -f packages/server/docker-compose.yml exec -T postgres pg_isready -U postgres > /dev/null 2>&1; then
        echo -e "${GREEN}Postgres is ready!${NC}"
        break
      fi
      if [ "$i" = "30" ]; then
        echo -e "${RED}Postgres failed to start after 30 seconds${NC}"
        exit 1
      fi
      sleep 1
    done

    echo -e "${YELLOW}Waiting for Redis to be ready...${NC}"
    for i in $(seq 1 15); do
      if docker compose -f packages/server/docker-compose.yml exec -T redis redis-cli ping > /dev/null 2>&1; then
        echo -e "${GREEN}Redis is ready!${NC}"
        break
      fi
      if [ "$i" = "15" ]; then
        echo -e "${RED}Redis failed to start after 15 seconds${NC}"
        exit 1
      fi
      sleep 1
    done

    echo -e "${GREEN}All services are running!${NC}"
    echo ""
    echo "  Postgres: localhost:5434 (user: postgres, password: postgres, db: interview)"
    echo "  Redis:    localhost:6390"
    echo ""
    echo "Next steps:"
    echo "  yarn db:migrate   # Run Prisma migrations"
    echo "  yarn db:seed      # Seed the database"
    echo "  yarn dev           # Start all services"
    ;;

  down)
    echo -e "${YELLOW}Stopping local services...${NC}"
    docker compose -f packages/server/docker-compose.yml down
    echo -e "${GREEN}Done.${NC}"
    ;;

  reset)
    echo -e "${YELLOW}Resetting local services (destroying volumes)...${NC}"
    docker compose -f packages/server/docker-compose.yml down -v
    echo -e "${GREEN}Done. Run './scripts/setup-local-services.sh up' to start fresh.${NC}"
    ;;

  status)
    docker compose -f packages/server/docker-compose.yml ps
    ;;

  *)
    echo "Usage: ./scripts/setup-local-services.sh [up|down|reset|status]"
    echo ""
    echo "  up      Start Postgres and Redis (default)"
    echo "  down    Stop services"
    echo "  reset   Stop services and destroy all data"
    echo "  status  Show service status"
    exit 1
    ;;
esac
