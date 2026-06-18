import './style.css'

const resume = {
  nameZh: '刘德鑫',
  nameEn: 'Dexin Liu',
  role: '上位机软件开发工程师 / 数字 IC 与 FPGA 通信算法',
  degree: 'Master of Engineering · Telecommunication Engineering',
  location: '中国重庆',
  phone: '13464529545',
  email: '请替换为你的邮箱',
  current: '中国电子科技集团（CETC）芯片技术研究院微波事业部 · 上位机软件开发工程师',
  intention: '现任：中国电子科技集团（CETC）芯片技术研究院微波事业部 · 上位机软件开发工程师',
  summary: '通信工程硕士，现就职于中国电子科技集团（CETC）芯片技术研究院微波事业部，担任上位机软件开发工程师。具备 FPGA 通信算法、嵌入式系统、硬件调试与数字系统设计经验，熟悉 Verilog/SystemVerilog、C/C++、Python 与 MATLAB，参与微波随钻通信、3G-ALE 短波通信、格雷母线定位系统等项目，关注高可靠低时延通信链路与工程落地。',
  stats: [
    ['当前', 'CETC 微波事业部'],
    ['5ms 内', 'PHY 层收发延迟'],
    ['0.5‰', '系统误码率测试水平'],
    ['2 项', '发明专利公开']
  ],
  skills: [
    '上位机软件开发', 'Verilog', 'SystemVerilog', 'FPGA', '数字 IC', 'C/C++', 'Python', 'MATLAB',
    'Vivado', 'Quartus II', 'Keil5', 'Altium Designer', 'Linux', 'Visual Studio',
    'DDR', 'I2C', 'SPI', 'USB', 'TCP/IP', 'STM32', '51 单片机', 'MX6U',
    '示波器', '频谱仪', '信号发生器'
  ],
  education: [
    {
      time: '2023.09 - 2026.06',
      school: '华中科技大学',
      major: '通信工程 · 硕士',
      courses: '矩阵论、FPGA 算法优化、嵌入式系统设计、无线通信、DSP 算法优化、大规模集成电路设计'
    },
    {
      time: '2017.09 - 2021.06',
      school: '南京航空航天大学',
      major: '信息工程 · 本科',
      courses: '数字电路基础、模拟电路基础、信号与系统、数字信号处理、计算机网络、通信原理'
    }
  ],
  experience: [
    {
      time: '当前',
      title: '上位机软件开发工程师',
      company: '中国电子科技集团（CETC）芯片技术研究院微波事业部',
      points: [
        '负责上位机软件开发相关工作，面向芯片技术研究与工程应用场景提供软件工具、调试界面或测试支撑。',
        '结合通信算法、嵌入式开发与硬件联调经验，支撑系统级验证、数据交互与工程化落地。'
      ]
    },
    {
      time: '2026.01 - 至今',
      title: '3G-ALE 短波电台通信开发',
      company: '中船 722 所 / 军方',
      points: [
        '负责美军军标 188-141B 中 2G-ALE 与 3G-ALE 算法开发。',
        '一阶段使用 MATLAB 实现发射机与接收机算法，并通过上位机传输波形至电台系统，测试热噪声、频偏、相偏与算法灵敏度。',
        '二阶段将 MATLAB 算法移植到 ARM 嵌入式系统，并使用官方 DSP 库完成工程实现。'
      ]
    },
    {
      time: '2024.03 - 2025.08',
      title: '硬件 / FPGA 系统设计',
      company: '神州高铁技术股份有限公司',
      points: [
        '参与校企合作项目“格雷母线定位系统抗干扰研制”。',
        '负责基于 51 单片机、STM32 的卡尔曼滤波器，以及基于 FPGA 的定位算法软件设计。',
        '参与 MFB 滤波器硬件设计，通过软硬件升级增强工业定位系统抗电磁干扰能力。'
      ]
    },
    {
      time: '2023.06 - 2025.01',
      title: 'FPGA 通信算法开发',
      company: '中国石油天然气集团公司',
      points: [
        '负责基于 Xilinx Artix-7 FPGA 的 PHY 层通信算法开发，包括随机化、CRC、Turbo 编解码、导频、扩频、QPSK、FIR 滤波等 Verilog 实现。',
        '负责射频硬件电路板调试，包括混频电路、数控 AGC 等芯片调试与系统稳定性测试。',
        '开发 MAC 层半双工通信协议，并设计频偏校正算法。'
      ]
    },
    {
      time: '2022.05 - 2023.06',
      title: '硬件工程师',
      company: '武汉利德测控技术有限公司',
      points: [
        '负责格雷母线定位二代产品嵌入式开发，覆盖 Altera Cyclone FPGA 定位算法优化、STM32 外设驱动开发与 PCB 测试。',
        '完成二代产品升级，并开发通信、解码信号自动增益等功能。'
      ]
    }
  ],
  achievements: [
    '专利：《一种手持式格雷母线检测装置及其工作方法》CN115993505A',
    '专利：《一种自动频率对准及自动增益方法电路及其工作方法》CN115051683A',
    '论文：《基于卡尔曼滤波的格雷母线定位系统设计》，期刊：工业自动化'
  ]
}

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top">${resume.nameEn}</a>
    <nav>
      <a href="#about">关于</a>
      <a href="#experience">经历</a>
      <a href="#skills">技能</a>
      <a href="#contact">联系</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero section-shell">
      <div class="hero-copy">
        <p class="eyebrow">Personal Portfolio</p>
        <h1>${resume.nameZh}<span>${resume.nameEn}</span></h1>
        <h2>${resume.role}</h2>
        <p class="degree">${resume.degree}</p>
        <p class="current-role">${resume.current}</p>
        <p class="summary">${resume.summary}</p>
        <div class="hero-actions">
          <a class="btn primary" href="./Dexin-Liu-Resume.pdf" download>下载简历 PDF</a>
          <a class="btn" href="#experience">查看项目经历</a>
        </div>
      </div>
      <aside class="portrait-card">
        <div class="portrait-frame">
          <img src="./profile.jpg" alt="${resume.nameZh} 个人照片" onerror="this.src='./profile-placeholder.svg'" />
        </div>
        <div class="portrait-caption">
          <strong>${resume.nameEn}</strong>
          <span>${resume.intention}</span>
        </div>
      </aside>
    </section>
<section id="about" class="section-shell two-column">
      <article class="panel">
        <p class="section-kicker">About</p>
        <h3>教育背景</h3>
        <div class="cards-list">
          ${resume.education.map(item => `
            <div class="mini-card">
              <time>${item.time}</time>
              <h4>${item.school}</h4>
              <p class="muted">${item.major}</p>
              <p>${item.courses}</p>
            </div>
          `).join('')}
        </div>
      </article>
      <article class="panel accent-panel">
        <p class="section-kicker">Direction</p>
        <h3>工程方向</h3>
        <p>现就职于中国电子科技集团（CETC）芯片技术研究院微波事业部，担任上位机软件开发工程师；同时具备数字 IC、FPGA、通信算法、嵌入式移植到硬件联调的完整链路开发经验。</p>
        <ul class="check-list">
          <li>上位机软件开发与系统调试工具建设</li>
          <li>FPGA 通信 PHY / MAC 算法设计</li>
          <li>高可靠低时延通信系统实现</li>
          <li>单片机与嵌入式系统开发</li>
          <li>硬件测试、射频链路与现场调试</li>
        </ul>
      </article>
    </section>

    <section id="experience" class="section-shell panel">
      <p class="section-kicker">Experience</p>
      <h3>项目与工作经历</h3>
      <div class="timeline">
        ${resume.experience.map(item => `
          <article class="timeline-item">
            <time>${item.time}</time>
            <div>
              <h4>${item.title}</h4>
              <p class="company">${item.company}</p>
              <ul>${item.points.map(point => `<li>${point}</li>`).join('')}</ul>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section id="skills" class="section-shell two-column">
      <article class="panel">
        <p class="section-kicker">Skills</p>
        <h3>技能栈</h3>
        <div class="tags">${resume.skills.map(skill => `<span>${skill}</span>`).join('')}</div>
      </article>
      <article class="panel">
        <p class="section-kicker">Research</p>
        <h3>专利与论文</h3>
        <ul class="achievement-list">${resume.achievements.map(item => `<li>${item}</li>`).join('')}</ul>
      </article>
    </section>

    <section id="contact" class="section-shell contact-panel">
      <div>
        <p class="section-kicker">Contact</p>
        <h3>期待交流上位机软件、数字 IC、FPGA 与通信系统开发机会</h3>
      </div>
      <div class="contact-links">
        <a href="tel:${resume.phone}">${resume.phone}</a>
        <span>${resume.location}</span>
      </div>
    </section>
  </main>
`
