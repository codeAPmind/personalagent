import React, { useState, useEffect } from 'react';
import { Activity, TrendingUp, Cloud, Baby, BookOpen, AlertCircle, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

const PersonalAssistant = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [lastRequestTime, setLastRequestTime] = useState(0);
  const [expandedSections, setExpandedSections] = useState({
    energy: true,
    stocks: true,
    macro: false,
    education: false,
    tech: false
  });

  // 女儿年龄计算
  const calculateAge = () => {
    const birthday = new Date('2021-07-12');
    const today = new Date();
    const months = (today.getFullYear() - birthday.getFullYear()) * 12 + 
                   (today.getMonth() - birthday.getMonth());
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    return { years, months: remainingMonths, totalMonths: months };
  };

  const daughterAge = calculateAge();

  // 检查缓存是否过期（超过1天）
  const isCacheExpired = (timestamp) => {
    if (!timestamp) return true;
    const cacheDate = new Date(timestamp);
    const now = new Date();
    const diffTime = Math.abs(now - cacheDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 1; // 超过1天认为过期
  };

  // 获取完整分析
  const fetchAnalysis = async (forceRefresh = true) => {
    // 防止频繁请求（至少间隔10秒）
    const now = Date.now();
    if (now - lastRequestTime < 10000) {
      const remainingSeconds = Math.ceil((10000 - (now - lastRequestTime)) / 1000);
      setError(`请求过于频繁，请等待 ${remainingSeconds} 秒后重试`);
      return;
    }
    
    setLoading(true);
    setError(null);
    setLastRequestTime(now);
    
    try {
      console.log('开始获取分析...');
      
      // 获取API Key（从环境变量或localStorage）
      const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY || 
                     localStorage.getItem('anthropic_api_key') ||
                     window.ANTHROPIC_API_KEY;
      
      if (!apiKey) {
        throw new Error('未配置API Key。请在环境变量中设置 VITE_ANTHROPIC_API_KEY，或在localStorage中设置 anthropic_api_key');
      }
      
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4000,
          messages: [{
            role: 'user',
            content: `你是一个智能个人助理。请使用web_search工具搜索最新信息，然后为深圳用户生成今日完整分析报告。

用户信息:
- 位置: 深圳
- 年龄: 38岁
- 个人体质: 地中海贫血、易疲劳
- 女儿: ${daughterAge.years}岁${daughterAge.months}个月 (2021年7月12日出生)
- 女儿健康状况: 过敏鼻炎
- 关注股票: TSLA, OPEN
- 今天日期: ${new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}

请先使用web_search搜索以下信息:
1. 深圳今日天气
2. 当前农历日期和节气信息
3. TSLA股票最新价格
4. OPEN股票最新价格
5. 黄金价格最新动态

然后按以下JSON格式返回分析(只返回纯JSON,不要markdown代码块):

{
  "energy": {
    "score": 75,
    "weather": {
      "temp": 18,
      "condition": "多云",
      "wind": "3级",
      "humidity": 65
    },
    "lunarDate": "当前农历日期和节气",
    "healthAdvice": {
      "seasonalCare": "结合当前农历节气的养生建议，针对地中海贫血和易疲劳体质",
      "dietReminder": "饮食提醒：控制糖分摄入，避免吃太饱，针对地中海贫血的饮食建议",
      "medicalAdvice": "医学建议：针对38岁、地中海贫血、易疲劳的医学健康建议"
    },
    "sleepAdvice": "根据今晚天气和体质给出具体睡眠建议",
    "workPressure": "分析当前日期的工作压力",
    "emotionRisk": "基于股市情况给出情绪管理建议",
    "energyAllocation": "根据综合情况建议精力分配，考虑易疲劳体质"
  },
  "stocks": {
    "TSLA": {
      "price": 385.50,
      "change": -2.3,
      "volume": "高于平均",
      "alert": "如果跌幅>2%则提示",
      "analysis": "基于搜索结果分析"
    },
    "OPEN": {
      "price": 28.40,
      "change": 1.2,
      "volume": "正常",
      "alert": null,
      "analysis": "基于搜索结果分析"
    }
  },
  "macro": {
    "gold": "基于搜索的黄金价格",
    "ipo": "本周IPO情况",
    "policy": "最新政策动态",
    "risks": ["识别的风险因素"]
  },
  "education": {
    "developmentStage": "根据年龄给出儿童发展特点",
    "thisWeek": [
      "具体建议1",
      "具体建议2",
      "具体建议3"
    ],
    "books": ["适合的绘本1", "适合的绘本2"],
    "tips": "育儿小贴士",
    "healthManagement": {
      "allergyCare": "针对过敏鼻炎的护理建议，包括环境、用药等",
      "dietAdvice": "针对过敏鼻炎的饮食建议，避免过敏原食物",
      "exerciseAdvice": "适合当前年龄儿童的运动建议，考虑过敏鼻炎情况"
    }
  },
  "tech": {
    "ai": ["最新AI动态1", "最新AI动态2"],
    "graphics": ["图形技术更新1", "图形技术更新2"],
    "quant": ["量化技术进展1", "量化技术进展2"],
    "learning": "基于当前精力状态的学习建议"
  }
}`
          }],
          tools: [{
            type: 'web_search_20250305',
            name: 'web_search'
          }]
        })
      });

      console.log('API响应状态:', response.status);

      // 处理429错误（请求频率限制）
      if (response.status === 429) {
        const retryAfter = response.headers.get('retry-after') || '60';
        const errorText = await response.text();
        let errorMessage = `请求频率超限 (429)。请等待 ${retryAfter} 秒后重试。`;
        
        try {
          const errorJson = JSON.parse(errorText);
          if (errorJson.error && errorJson.error.message) {
            errorMessage = `请求频率超限: ${errorJson.error.message}。请等待 ${retryAfter} 秒后重试。`;
          }
        } catch (e) {
          // 忽略JSON解析错误
        }
        
        throw new Error(errorMessage);
      }
      
      // 处理401错误（API Key无效）
      if (response.status === 401) {
        throw new Error('API Key无效或未授权。请检查API Key配置。');
      }
      
      // 处理其他错误
      if (!response.ok) {
        const errorText = await response.text();
        let errorMessage = `API请求失败: ${response.status}`;
        
        try {
          const errorJson = JSON.parse(errorText);
          if (errorJson.error && errorJson.error.message) {
            errorMessage = `API请求失败: ${errorJson.error.message}`;
          }
        } catch (e) {
          // 忽略JSON解析错误
        }
        
        throw new Error(errorMessage);
      }

      const result = await response.json();
      console.log('API返回结果:', result);

      // 提取文本内容
      let analysisText = '';
      if (result.content && Array.isArray(result.content)) {
        analysisText = result.content
          .filter(item => item.type === 'text')
          .map(item => item.text)
          .join('\n');
      }

      console.log('提取的文本:', analysisText);

      if (!analysisText) {
        throw new Error('未能从API获取有效响应');
      }

      // 清理JSON格式
      analysisText = analysisText
        .replace(/```json\s*/g, '')
        .replace(/```\s*/g, '')
        .trim();

      // 尝试找到JSON对象
      const jsonStart = analysisText.indexOf('{');
      const jsonEnd = analysisText.lastIndexOf('}');
      
      if (jsonStart !== -1 && jsonEnd !== -1) {
        analysisText = analysisText.substring(jsonStart, jsonEnd + 1);
      }

      console.log('清理后的JSON:', analysisText);

      const analysisData = JSON.parse(analysisText);
      console.log('解析后的数据:', analysisData);
      
      setData(analysisData);
      
      // 保存到存储
      try {
        await window.storage.set('latest_analysis', JSON.stringify({
          data: analysisData,
          timestamp: new Date().toISOString()
        }));
        console.log('数据已保存到存储');
      } catch (storageError) {
        console.warn('保存到存储失败:', storageError);
      }
      
    } catch (err) {
      console.error('分析失败详情:', err);
      const errorMessage = err.message || '获取分析失败';
      setError(errorMessage);
      
      // 如果是429错误，重置lastRequestTime以便用户等待后重试
      if (errorMessage.includes('429') || errorMessage.includes('频率超限')) {
        setLastRequestTime(0);
      }
      
      // 尝试加载缓存数据（仅在缓存未过期时）
      try {
        const saved = await window.storage.get('latest_analysis');
        if (saved && saved.value) {
          const parsed = JSON.parse(saved.value);
          if (!isCacheExpired(parsed.timestamp)) {
            setData(parsed.data);
            setError('API调用失败，使用缓存数据 (最后更新: ' + new Date(parsed.timestamp).toLocaleString('zh-CN') + ')');
          } else {
            setError('API调用失败，且缓存已过期。请检查网络连接后重试。');
            // 清除过期缓存
            try {
              await window.storage.remove('latest_analysis');
            } catch (e) {
              console.error('清除过期缓存失败:', e);
            }
          }
        } else {
          setError('API调用失败，且无可用缓存数据。请检查网络连接后重试。');
        }
      } catch (cacheError) {
        console.error('加载缓存失败:', cacheError);
        setError('API调用失败，且无法加载缓存数据。请检查网络连接后重试。');
      }
    } finally {
      setLoading(false);
    }
  };

  // 初始加载缓存数据
  useEffect(() => {
    const loadCache = async () => {
      try {
        const saved = await window.storage.get('latest_analysis');
        if (saved && saved.value) {
          const parsed = JSON.parse(saved.value);
          // 只加载未过期的缓存
          if (!isCacheExpired(parsed.timestamp)) {
            setData(parsed.data);
            console.log('已加载缓存数据 (最后更新: ' + new Date(parsed.timestamp).toLocaleString('zh-CN') + ')');
          } else {
            console.log('缓存已过期，需要刷新');
            // 清除过期缓存
            try {
              await window.storage.remove('latest_analysis');
            } catch (e) {
              console.error('清除过期缓存失败:', e);
            }
          }
        }
      } catch (e) {
        console.log('无缓存数据:', e);
      }
    };
    loadCache();
  }, []);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getStockColor = (change) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* 头部 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">智能个人助理</h1>
              <p className="text-gray-600 mt-1">
                {new Date().toLocaleDateString('zh-CN', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric', 
                  weekday: 'long' 
                })}
              </p>
            </div>
            <button
              onClick={() => fetchAnalysis(true)}
              disabled={loading}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? '分析中...' : '刷新分析'}
            </button>
          </div>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6 rounded">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-2" />
              <div>
                <p className="text-yellow-800 font-semibold">提示</p>
                <p className="text-yellow-700 text-sm mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* 加载状态 */}
        {loading && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <RefreshCw className="w-16 h-16 mx-auto text-indigo-600 animate-spin mb-4" />
            <p className="text-gray-600 text-lg">正在分析中...</p>
            <p className="text-gray-500 text-sm mt-2">正在搜索最新数据并生成报告</p>
          </div>
        )}

        {/* 欢迎界面 */}
        {!data && !loading && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <Activity className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 mb-2">欢迎使用智能助理</h2>
            <p className="text-gray-600 mb-6">点击"刷新分析"获取今日完整报告</p>
            <p className="text-sm text-gray-500">
              系统将自动分析: 健康养生 · 深圳天气 · TSLA/OPEN股票 · 女儿教育健康 · 技术动态
            </p>
          </div>
        )}

        {/* 主内容 */}
        {data && (
          <div className="space-y-4">
            {/* 1. 精力状态管理 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div 
                className="p-6 cursor-pointer flex items-center justify-between bg-gradient-to-r from-purple-500 to-indigo-600 text-white"
                onClick={() => toggleSection('energy')}
              >
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6" />
                  <h2 className="text-xl font-bold">精力状态管理</h2>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold">{data.energy.score}%</span>
                  {expandedSections.energy ? <ChevronUp /> : <ChevronDown />}
                </div>
              </div>
              
              {expandedSections.energy && (
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600">温度</div>
                      <div className="text-2xl font-bold text-blue-600">{data.energy.weather.temp}°C</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600">天气</div>
                      <div className="text-lg font-semibold">{data.energy.weather.condition}</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600">风力</div>
                      <div className="text-lg font-semibold">{data.energy.weather.wind}</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-600">湿度</div>
                      <div className="text-lg font-semibold">{data.energy.weather.humidity}%</div>
                    </div>
                  </div>
                  
                  {data.energy.lunarDate && (
                    <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
                      <div className="font-semibold text-purple-800 mb-1">📅 农历节气</div>
                      <div className="text-gray-700">{data.energy.lunarDate}</div>
                    </div>
                  )}
                  
                  {data.energy.healthAdvice && (
                    <div className="space-y-3">
                      <div className="bg-orange-50 border-l-4 border-orange-500 p-4">
                        <div className="font-semibold text-orange-800 mb-1">🌿 节气养生</div>
                        <div className="text-gray-700">{data.energy.healthAdvice.seasonalCare}</div>
                      </div>
                      <div className="bg-red-50 border-l-4 border-red-500 p-4">
                        <div className="font-semibold text-red-800 mb-1">🍽️ 饮食提醒</div>
                        <div className="text-gray-700">{data.energy.healthAdvice.dietReminder}</div>
                      </div>
                      <div className="bg-teal-50 border-l-4 border-teal-500 p-4">
                        <div className="font-semibold text-teal-800 mb-1">🏥 医学建议</div>
                        <div className="text-gray-700">{data.energy.healthAdvice.medicalAdvice}</div>
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-3">
                    <div className="bg-green-50 border-l-4 border-green-500 p-4">
                      <div className="font-semibold text-green-800 mb-1">💤 睡眠建议</div>
                      <div className="text-gray-700">{data.energy.sleepAdvice}</div>
                    </div>
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
                      <div className="font-semibold text-yellow-800 mb-1">📊 工作压力</div>
                      <div className="text-gray-700">{data.energy.workPressure}</div>
                    </div>
                    <div className="bg-pink-50 border-l-4 border-pink-500 p-4">
                      <div className="font-semibold text-pink-800 mb-1">😌 情绪管理</div>
                      <div className="text-gray-700">{data.energy.emotionRisk}</div>
                    </div>
                    <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
                      <div className="font-semibold text-indigo-800 mb-1">⚡ 精力分配</div>
                      <div className="text-gray-700">{data.energy.energyAllocation}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. 股票监测 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div 
                className="p-6 cursor-pointer flex items-center justify-between bg-gradient-to-r from-green-500 to-emerald-600 text-white"
                onClick={() => toggleSection('stocks')}
              >
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6" />
                  <h2 className="text-xl font-bold">股票监测</h2>
                </div>
                {expandedSections.stocks ? <ChevronUp /> : <ChevronDown />}
              </div>
              
              {expandedSections.stocks && (
                <div className="p-6 space-y-4">
                  {Object.entries(data.stocks).map(([symbol, stock]) => (
                    <div key={symbol} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800">{symbol}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-3xl font-bold">${stock.price}</span>
                            <span className={`text-xl font-semibold ${getStockColor(stock.change)}`}>
                              {stock.change > 0 ? '+' : ''}{stock.change}%
                            </span>
                          </div>
                        </div>
                        {stock.alert && (
                          <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                            ⚠️ {stock.alert}
                          </div>
                        )}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        成交量: {stock.volume}
                      </div>
                      <div className="text-gray-700 bg-gray-50 p-3 rounded">
                        {stock.analysis}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3. 宏观环境 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div 
                className="p-6 cursor-pointer flex items-center justify-between bg-gradient-to-r from-amber-500 to-orange-600 text-white"
                onClick={() => toggleSection('macro')}
              >
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-6 h-6" />
                  <h2 className="text-xl font-bold">宏观环境监测</h2>
                </div>
                {expandedSections.macro ? <ChevronUp /> : <ChevronDown />}
              </div>
              
              {expandedSections.macro && (
                <div className="p-6 space-y-3">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <div className="font-semibold text-yellow-800 mb-1">🪙 黄金</div>
                      <div className="text-gray-700">{data.macro.gold}</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="font-semibold text-blue-800 mb-1">🎯 IPO动态</div>
                      <div className="text-gray-700">{data.macro.ipo}</div>
                    </div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="font-semibold text-purple-800 mb-1">📋 政策动向</div>
                    <div className="text-gray-700">{data.macro.policy}</div>
                  </div>
                  {data.macro.risks && data.macro.risks.length > 0 && (
                    <div className="bg-red-50 p-4 rounded-lg">
                      <div className="font-semibold text-red-800 mb-2">⚠️ 风险提示</div>
                      {data.macro.risks.map((risk, idx) => (
                        <div key={idx} className="text-gray-700">• {risk}</div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 4. 女儿教育与健康 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div 
                className="p-6 cursor-pointer flex items-center justify-between bg-gradient-to-r from-pink-500 to-rose-600 text-white"
                onClick={() => toggleSection('education')}
              >
                <div className="flex items-center gap-3">
                  <Baby className="w-6 h-6" />
                  <h2 className="text-xl font-bold">女儿教育与健康</h2>
                </div>
                <div className="text-sm">
                  {daughterAge.years}岁{daughterAge.months}个月
                  {expandedSections.education ? <ChevronUp className="inline ml-2" /> : <ChevronDown className="inline ml-2" />}
                </div>
              </div>
              
              {expandedSections.education && (
                <div className="p-6 space-y-4">
                  <div className="bg-pink-50 p-4 rounded-lg">
                    <div className="font-semibold text-pink-800 mb-2">🌟 发展阶段</div>
                    <div className="text-gray-700">{data.education.developmentStage}</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="font-semibold text-purple-800 mb-2">📅 本周建议</div>
                    {data.education.thisWeek.map((item, idx) => (
                      <div key={idx} className="text-gray-700 mb-1">• {item}</div>
                    ))}
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="font-semibold text-blue-800 mb-2">📚 推荐绘本</div>
                    <div className="flex flex-wrap gap-2">
                      {data.education.books.map((book, idx) => (
                        <span key={idx} className="bg-white px-3 py-1 rounded-full text-sm">
                          {book}
                        </span>
                      ))}
                    </div>
                  </div>
                  {data.education.healthManagement && (
                    <div className="space-y-3">
                      <div className="font-semibold text-gray-800 text-lg mb-2">🏥 健康管理</div>
                      <div className="bg-red-50 border-l-4 border-red-500 p-4">
                        <div className="font-semibold text-red-800 mb-1">🤧 过敏护理</div>
                        <div className="text-gray-700">{data.education.healthManagement.allergyCare}</div>
                      </div>
                      <div className="bg-orange-50 border-l-4 border-orange-500 p-4">
                        <div className="font-semibold text-orange-800 mb-1">🍎 饮食建议</div>
                        <div className="text-gray-700">{data.education.healthManagement.dietAdvice}</div>
                      </div>
                      <div className="bg-green-50 border-l-4 border-green-500 p-4">
                        <div className="font-semibold text-green-800 mb-1">🏃 运动建议</div>
                        <div className="text-gray-700">{data.education.healthManagement.exerciseAdvice}</div>
                      </div>
                    </div>
                  )}
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="font-semibold text-green-800 mb-1">💡 小贴士</div>
                    <div className="text-gray-700">{data.education.tips}</div>
                  </div>
                </div>
              )}
            </div>

            {/* 5. 技术学习 */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div 
                className="p-6 cursor-pointer flex items-center justify-between bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                onClick={() => toggleSection('tech')}
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-6 h-6" />
                  <h2 className="text-xl font-bold">技术动态追踪</h2>
                </div>
                {expandedSections.tech ? <ChevronUp /> : <ChevronDown />}
              </div>
              
              {expandedSections.tech && (
                <div className="p-6 space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="font-semibold text-purple-800 mb-2">🤖 AI技术</div>
                      {data.tech.ai.map((item, idx) => (
                        <div key={idx} className="text-sm text-gray-700 mb-1">• {item}</div>
                      ))}
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="font-semibold text-blue-800 mb-2">🎨 图形技术</div>
                      {data.tech.graphics.map((item, idx) => (
                        <div key={idx} className="text-sm text-gray-700 mb-1">• {item}</div>
                      ))}
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="font-semibold text-green-800 mb-2">📊 量化技术</div>
                      {data.tech.quant.map((item, idx) => (
                        <div key={idx} className="text-sm text-gray-700 mb-1">• {item}</div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <div className="font-semibold text-indigo-800 mb-1">🎯 学习建议</div>
                    <div className="text-gray-700">{data.tech.learning}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalAssistant;