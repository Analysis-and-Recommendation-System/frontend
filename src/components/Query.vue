<template>
  <div class="query-container">
    <el-card class="query-card">
      <template #header>
        <div class="card-header">
          <el-icon :size="20"><Search /></el-icon>
          <span>高校信息查询</span>
        </div>
      </template>

      <el-tabs v-model="activeTab" type="border-card">
        <el-tab-pane label="基本查询" name="basic">
          <el-form :model="basicForm" label-width="100px">
            <el-form-item label="省份">
              <el-input v-model="basicForm.province" placeholder="请输入省份" />
            </el-form-item>
            <el-form-item label="考生类别">
              <el-select v-model="basicForm.examineeType" placeholder="请选择考生类别" style="width: 100%">
                <el-option label="理科" value="理科" />
                <el-option label="文科" value="文科" />
                <el-option label="综合" value="综合" />
              </el-select>
            </el-form-item>
            <el-form-item label="分数">
              <el-input-number v-model="basicForm.score" :min="0" :max="750" style="width: 100%" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleBasicQuery" :loading="loading">
                <el-icon><Search /></el-icon>
                查询
              </el-button>
              <el-button @click="resetBasicForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="按名称查询" name="name">
          <el-form :model="nameForm" label-width="100px">
            <el-form-item label="院校名称">
              <el-input v-model="nameForm.collegeName" placeholder="请输入院校名称" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleNameQuery" :loading="loading">
                <el-icon><Search /></el-icon>
                查询
              </el-button>
              <el-button @click="resetNameForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="按分数查询" name="score">
          <el-form :model="scoreForm" label-width="100px">
            <el-form-item label="最低分数">
              <el-input-number v-model="scoreForm.minScore" :min="0" :max="750" style="width: 100%" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleScoreQuery" :loading="loading">
                <el-icon><Search /></el-icon>
                查询
              </el-button>
              <el-button @click="resetScoreForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="按批次查询" name="batch">
          <el-form :model="batchForm" label-width="100px">
            <el-form-item label="录取批次">
              <el-select v-model="batchForm.batch" placeholder="请选择录取批次" style="width: 100%">
                <el-option label="本科一批" value="本科一批" />
                <el-option label="本科二批" value="本科二批" />
                <el-option label="专科批" value="专科批" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleBatchQuery" :loading="loading">
                <el-icon><Search /></el-icon>
                查询
              </el-button>
              <el-button @click="resetBatchForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="组合查询" name="advanced">
          <el-form :model="advancedForm" label-width="100px">
            <el-form-item label="院校名称">
              <el-input v-model="advancedForm.collegeName" placeholder="可选" />
            </el-form-item>
            <el-form-item label="录取批次">
              <el-select v-model="advancedForm.batch" placeholder="可选" clearable style="width: 100%">
                <el-option label="本科一批" value="本科一批" />
                <el-option label="本科二批" value="本科二批" />
                <el-option label="专科批" value="专科批" />
              </el-select>
            </el-form-item>
            <el-form-item label="考生类别">
              <el-select v-model="advancedForm.examineeType" placeholder="可选" clearable style="width: 100%">
                <el-option label="理科" value="理科" />
                <el-option label="文科" value="文科" />
                <el-option label="综合" value="综合" />
              </el-select>
            </el-form-item>
            <el-form-item label="分数范围">
              <el-col :span="11">
                <el-input-number v-model="advancedForm.minScore" :min="0" :max="750" placeholder="最低分" style="width: 100%" />
              </el-col>
              <el-col :span="2" style="text-align: center">-</el-col>
              <el-col :span="11">
                <el-input-number v-model="advancedForm.maxScore" :min="0" :max="750" placeholder="最高分" style="width: 100%" />
              </el-col>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleAdvancedQuery" :loading="loading">
                <el-icon><Search /></el-icon>
                查询
              </el-button>
              <el-button @click="resetAdvancedForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <el-card v-if="results.length > 0" class="result-card">
      <template #header>
        <div class="card-header">
          <el-icon :size="20"><List /></el-icon>
          <span>查询结果 ({{ results.length }}条)</span>
        </div>
      </template>
      <el-table :data="results" stripe style="width: 100%">
        <el-table-column prop="院校名称" label="院校名称" />
        <el-table-column prop="省份" label="省份" />
        <el-table-column prop="考生类别" label="考生类别" />
        <el-table-column prop="最低分" label="最低分" sortable />
        <el-table-column prop="录取批次" label="录取批次" />
        <el-table-column prop="学费" label="学费" />
      </el-table>
    </el-card>

    <el-empty v-if="!loading && results.length === 0 && hasSearched" description="暂无查询结果" />
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Search, List } from '@element-plus/icons-vue'
import {
  queryColleges,
  queryByCollegeName,
  queryByMinScore,
  queryByBatch,
  queryByMultipleConditions
} from '../api/college'

const activeTab = ref('basic')
const loading = ref(false)
const results = ref([])
const hasSearched = ref(false)

const basicForm = reactive({
  province: '',
  examineeType: '',
  score: null
})

const nameForm = reactive({
  collegeName: ''
})

const scoreForm = reactive({
  minScore: null
})

const batchForm = reactive({
  batch: ''
})

const advancedForm = reactive({
  collegeName: '',
  batch: '',
  examineeType: '',
  minScore: null,
  maxScore: null
})

const handleBasicQuery = async () => {
  if (!basicForm.province || !basicForm.examineeType || !basicForm.score) {
    ElMessage.warning('请填写完整的查询条件')
    return
  }
  loading.value = true
  hasSearched.value = true
  try {
    const res = await queryColleges(basicForm.province, basicForm.examineeType, basicForm.score)
    if (res.code === 0) {
      results.value = res.data || []
    } else {
      ElMessage.error(res.message || '查询失败')
      results.value = []
    }
  } catch (error) {
    ElMessage.error('查询失败')
    results.value = []
  } finally {
    loading.value = false
  }
}

const handleNameQuery = async () => {
  if (!nameForm.collegeName) {
    ElMessage.warning('请输入院校名称')
    return
  }
  loading.value = true
  hasSearched.value = true
  try {
    const res = await queryByCollegeName(nameForm.collegeName)
    if (res.code === 0) {
      results.value = res.data || []
    } else {
      ElMessage.error(res.message || '查询失败')
      results.value = []
    }
  } catch (error) {
    ElMessage.error('查询失败')
    results.value = []
  } finally {
    loading.value = false
  }
}

const handleScoreQuery = async () => {
  if (!scoreForm.minScore) {
    ElMessage.warning('请输入最低分数')
    return
  }
  loading.value = true
  hasSearched.value = true
  try {
    const res = await queryByMinScore(scoreForm.minScore)
    if (res.code === 0) {
      results.value = res.data || []
    } else {
      ElMessage.error(res.message || '查询失败')
      results.value = []
    }
  } catch (error) {
    ElMessage.error('查询失败')
    results.value = []
  } finally {
    loading.value = false
  }
}

const handleBatchQuery = async () => {
  if (!batchForm.batch) {
    ElMessage.warning('请选择录取批次')
    return
  }
  loading.value = true
  hasSearched.value = true
  try {
    const res = await queryByBatch(batchForm.batch)
    if (res.code === 0) {
      results.value = res.data || []
    } else {
      ElMessage.error(res.message || '查询失败')
      results.value = []
    }
  } catch (error) {
    ElMessage.error('查询失败')
    results.value = []
  } finally {
    loading.value = false
  }
}

const handleAdvancedQuery = async () => {
  loading.value = true
  hasSearched.value = true
  try {
    const params = {
      collegeName: advancedForm.collegeName || undefined,
      batch: advancedForm.batch || undefined,
      examineeType: advancedForm.examineeType || undefined,
      minScore: advancedForm.minScore || undefined,
      maxScore: advancedForm.maxScore || undefined
    }
    const res = await queryByMultipleConditions(params)
    if (res.code === 0) {
      results.value = res.data || []
    } else {
      ElMessage.error(res.message || '查询失败')
      results.value = []
    }
  } catch (error) {
    ElMessage.error('查询失败')
    results.value = []
  } finally {
    loading.value = false
  }
}

const resetBasicForm = () => {
  basicForm.province = ''
  basicForm.examineeType = ''
  basicForm.score = null
  results.value = []
  hasSearched.value = false
}

const resetNameForm = () => {
  nameForm.collegeName = ''
  results.value = []
  hasSearched.value = false
}

const resetScoreForm = () => {
  scoreForm.minScore = null
  results.value = []
  hasSearched.value = false
}

const resetBatchForm = () => {
  batchForm.batch = ''
  results.value = []
  hasSearched.value = false
}

const resetAdvancedForm = () => {
  advancedForm.collegeName = ''
  advancedForm.batch = ''
  advancedForm.examineeType = ''
  advancedForm.minScore = null
  advancedForm.maxScore = null
  results.value = []
  hasSearched.value = false
}
</script>

<style scoped>
.query-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.query-card {
  margin-bottom: 20px;
}

.result-card {
  margin-top: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 600;
}

.el-table {
  margin-top: 10px;
}
</style>
