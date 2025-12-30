<template>
  <el-menu :default-active="$route.path" class="el-menu-demo" mode="horizontal" router>
    <el-menu-item index="/home">Home</el-menu-item>
    <el-menu-item index="/query">Query</el-menu-item>
    <el-menu-item index="/profile">用户详情</el-menu-item>
  </el-menu>
</template>

<script setup>
</script>

<style scoped>
.el-menu-demo {
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-bottom: none;
}

.el-menu-demo :deep(.el-menu-item) {
  color: white;
  border-bottom: 2px solid transparent;
}

.el-menu-demo :deep(.el-menu-item:hover),
.el-menu-demo :deep(.el-menu-item.is-active) {
  background: rgba(255, 255, 255, 0.1);
  border-bottom: 2px solid white;
}
</style>
