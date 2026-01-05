import request from '../utils/request'

export const queryColleges = (province: string, examineeType: string, score: number) => {
  return request({
    url: '/colleges/query',
    method: 'get',
    params: { province, examineeType, score }
  })
}

export const queryByCollegeName = (collegeName: string) => {
  return request({
    url: '/colleges/byName',
    method: 'get',
    params: { collegeName }
  })
}

export const queryByMinScore = (score: number) => {
  return request({
    url: '/colleges/byMinScore',
    method: 'get',
    params: { score }
  })
}

export const queryByBatch = (batch: string) => {
  return request({
    url: '/colleges/byBatch',
    method: 'get',
    params: { batch }
  })
}

export const queryByExamineeTypeOnly = (examineeType: string) => {
  return request({
    url: '/colleges/byExamineeType',
    method: 'get',
    params: { examineeType }
  })
}

export const queryByMultipleConditions = (params: {
  collegeName?: string
  batch?: string
  examineeType?: string
  minScore?: number
  maxScore?: number
}) => {
  return request({
    url: '/colleges/advanced',
    method: 'get',
    params
  })
}
