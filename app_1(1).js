// 全局定义军事风格的配色方案（复用所有图表）
const militaryTheme = {
  // 主色：军绿、深蓝、金属灰、警戒橙（贴合军事主题）
  colors: [
    '#2C5F2D', // 军绿（主色）
    '#0F2B48', // 深蓝
    '#4A4A4A', // 金属灰
    '#FF4500', // 警戒橙
    '#8FBC8F', // 浅军绿
    '#1E3A5F', // 深海蓝
  ],
  // 图表背景和文本样式
  options: {
    responsive: true, // 响应式适配
    maintainAspectRatio: false, // 取消固定比例，适配卡片高度
    // 图表整体样式
    plugins: {
      legend: {
        labels: {
          color: '#E0E0E0', // 图例文字：浅灰色（适配暗黑背景）
          font: {
            family: 'Microsoft YaHei',
            size: 12
          }
        }
      },
      tooltip: {
        // 提示框样式优化
        backgroundColor: 'rgba(10, 25, 41, 0.9)',
        borderColor: '#2C5F2D',
        borderWidth: 1,
        titleColor: '#FFFFFF',
        bodyColor: '#E0E0E0',
        padding: 10,
        cornerRadius: 4 // 硬朗圆角，匹配军工风格
      },
      title: {
        color: '#E0E0E0',
        font: {
          size: 14,
          weight: 'bold'
        }
      }
    },
    // 坐标轴样式（针对柱状图、折线图、雷达图）
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)' // X轴网格线：浅透明白
        },
        ticks: {
          color: '#E0E0E0' // X轴刻度文字：浅灰色
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)' // Y轴网格线：浅透明白
        },
        ticks: {
          color: '#E0E0E0' // Y轴刻度文字：浅灰色
        }
      },
      // 雷达图坐标轴特殊配置
      r: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        angleLines: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        pointLabels: {
          color: '#E0E0E0'
        }
      }
    },
    // 饼图/环形图样式
    cutout: '60%', // 环形图默认镂空比例
    elements: {
      line: {
        tension: 0.1 // 折线图线条更硬朗，贴合军事风格
      },
      bar: {
        borderRadius: 2 // 柱状图轻微圆角，避免尖锐
      }
    }
  }
};

// 1. 军费对比柱状图
new Chart(document.getElementById('chart1'), {
  type: 'bar',
  data: {
    labels: ['美国', '中国', '俄罗斯', '印度', '英国'],
    datasets: [{
      label: '军费(亿美元)',
      data: [9970, 3140, 1490, 861, 740],
      backgroundColor: militaryTheme.colors, // 应用军事配色
      borderColor: '#4A4A4A', // 金属灰边框
      borderWidth: 1
    }]
  },
  options: militaryTheme.options // 应用全局样式
});

// 2. 中国国防预算折线图
new Chart(document.getElementById('chart2'), {
  type: 'line',
  data: {
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    datasets: [{
      label: '中国国防预算(亿元)',
      data: [11899, 12680, 13553, 14505, 15537, 16655],
      backgroundColor: 'rgba(44, 95, 45, 0.2)', // 军绿半透明填充
      borderColor: militaryTheme.colors[0], // 军绿边框
      borderWidth: 2,
      pointBackgroundColor: '#FF4500', // 警戒橙数据点
      pointBorderColor: '#FFFFFF',
      pointRadius: 4
    }]
  },
  options: {
    ...militaryTheme.options,
    plugins: {
      ...militaryTheme.options.plugins,
      title: {
        display: true,
        text: '中国国防预算年度增长趋势' // 新增标题，提升可读性
      }
    }
  }
});

// 3. 军事相关占比饼图
new Chart(document.getElementById('chart3'), {
  type: 'pie',
  data: {
    labels: ['美国', '中国', '印度', '英国', '德国'],
    datasets: [{
      data: [3.4, 1.6, 2.4, 2.2, 1.5],
      backgroundColor: militaryTheme.colors, // 应用军事配色
      borderColor: '#0A1929', // 背景色边框，融合整体风格
      borderWidth: 2
    }]
  },
  options: {
    ...militaryTheme.options,
    plugins: {
      ...militaryTheme.options.plugins,
      title: {
        display: true,
        text: '各国军事相关指标占比（示意）' // 补充标题，说明数据含义
      }
    }
  }
});

// 4. 全球军事支出区域分布环形图
new Chart(document.getElementById('chart4'), {
  type: 'doughnut',
  data: {
    labels: ['北美', '亚洲', '欧洲', '中东', '其他'],
    datasets: [{
      data: [40, 28, 20, 8, 4],
      backgroundColor: militaryTheme.colors, // 应用军事配色
      borderColor: '#0A1929',
      borderWidth: 2
    }]
  },
  options: {
    ...militaryTheme.options,
    plugins: {
      ...militaryTheme.options.plugins,
      title: {
        display: true,
        text: '全球军事支出区域分布（%）'
      }
    }
  }
});

// 5. 军事科技重要性雷达图
new Chart(document.getElementById('chart5'), {
  type: 'radar',
  data: {
    labels: ['航天技术', '人工智能', '无人系统', '网络安全', '材料科技'],
    datasets: [{
      label: '军事科技重要性示意',
      data: [90, 85, 80, 75, 70],
      backgroundColor: 'rgba(44, 95, 45, 0.2)',
      borderColor: militaryTheme.colors[0],
      borderWidth: 2,
      pointBackgroundColor: '#FF4500',
      pointBorderColor: '#FFFFFF'
    }]
  },
  options: militaryTheme.options
});

// 6. 国防人才需求柱状图
new Chart(document.getElementById('chart6'), {
  type: 'bar',
  data: {
    labels: ['科技研发', '工程制造', '信息技术', '管理保障', '国际合作'],
    datasets: [{
      label: '国防相关人才需求领域(示意)',
      data: [90, 80, 85, 60, 50],
      backgroundColor: militaryTheme.colors.slice(0,5), // 截取前5个配色
      borderColor: '#4A4A4A',
      borderWidth: 1
    }]
  },
  options: {
    ...militaryTheme.options,
    plugins: {
      ...militaryTheme.options.plugins,
      title: {
        display: true,
        text: '国防相关人才需求领域占比（示意）'
      }
    }
  }
});