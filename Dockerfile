# === Build Backend ===
FROM maven:3.9-eclipse-temurin-17 AS backend-builder
WORKDIR /build
COPY pom.xml ./
COPY to-dotchi-backend/ ./to-dotchi-backend/

# === Build Frontend ===
FROM node:20 AS frontend-builder
WORKDIR /app
COPY to-dotchi-frontend/ ./
RUN npm ci && npm run build

# === Combine: Copy frontend into backend before JAR build ===
FROM backend-builder AS jar-builder
COPY --from=frontend-builder /app/dist/ ./to-dotchi-backend/src/main/resources/static
RUN mvn -f to-dotchi-backend/pom.xml clean package -DskipTests

# === Final runtime image ===
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=jar-builder /build/to-dotchi-backend/target/*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]

