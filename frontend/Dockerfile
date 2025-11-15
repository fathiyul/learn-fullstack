# Use an official Nginx image as the base.
# Nginx is a very lightweight and high-performance web server.
# 'alpine' is a minimal version, which makes our image smaller.
FROM nginx:1.25-alpine

# Nginx serves files from '/usr/share/nginx/html' by default.
# We copy our single index.html file into that directory.
COPY index.html /usr/share/nginx/html/index.html

# Nginx already knows to expose port 80, so we don't need
# to add an EXPOSE instruction.