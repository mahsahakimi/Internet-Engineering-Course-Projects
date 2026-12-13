# Stage 1: compile the application and package it with its dependencies.
FROM maven:3.9.9-eclipse-temurin-21 AS build

WORKDIR /app

COPY pom.xml .
COPY src ./src

RUN mvn -B -DskipTests clean package

# Stage 2: Alpine JRE. The Alpine base is what keeps the image near 200MB.
FROM eclipse-temurin:21-jre-alpine

WORKDIR /app

COPY --from=build /app/target/mio-book-0.0.1-SNAPSHOT.war /app/app.war

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.war"]