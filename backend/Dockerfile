# Use an official Node.js image.
# Using a specific version (e.g., 18) is good practice.
FROM node:18-alpine

# Set the working directory *inside* the container
WORKDIR /app

# Copy package.json and package-lock.json first.
# This takes advantage of Docker's layer caching.
# If these files don't change, Docker won't re-run 'npm install'.
COPY package*.json ./

# Install the dependencies
RUN npm install

# Copy the rest of our application code (just server.js)
COPY . .

# Tell Docker that our app runs on port 3001
EXPOSE 3001

# The command to run when the container starts
CMD [ "npm", "start" ]