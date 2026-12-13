/**
 * ACL4SSR_Online_Full_WithIcon —— Clash Party / Mihomo Party 覆写脚本（JavaScript 版）
 *
 * 原文件（YAML 版）:
 *   https://github.com/mihomo-party-org/override-hub/blob/main/yaml/ACL4SSR_Online_Full_WithIcon.yaml
 *
 * 用法：Mihomo Party →「覆写」页面 → 用链接或本地文件导入 → 订阅管理 → 编辑信息 → 选择本覆写。
 *
 * 与 YAML 版的等价关系（YAML 覆写走「深度合并」）：
 *   - proxy-groups：整体替换（YAML 中写同名的数组键也是整体替换，不会合并）；
 *   - rules       ：整体替换；
 *   - rule-providers：合并进订阅原有条目（同名覆盖，其它保留），与 YAML 的深度合并一致。
 *   入口函数名必须是 main，接收 config 并返回修改后的 config。
 */

function main(config) {
  /* ------------------------------------------------------------------ *
   * 0. 小工具
   * ------------------------------------------------------------------ */

  // 规则集统一前缀：ACL4SSR 官方 Clash 规则集
  const ACL4SSR_BASE =
    'https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/';

  // 生成一个 http 类型的 rule-provider，等价于 YAML 里那一大段
  //   url: <BASE><file>  path: ./ruleset/<file>  interval: 86400  format: text  type: http
  function provider(file, behavior) {
    return {
      type: 'http',
      url: ACL4SSR_BASE + file,
      path: './ruleset/' + file.split('/').pop(),
      behavior: behavior || 'classical',
      interval: 86400,
      format: 'text'
    };
  }

  // 生成「按地区/关键字自动挑选节点」的 url-test 分组
  function autoGroup(name, icon, filter) {
    return {
      name: name,
      icon: icon,
      'include-all': true,
      filter: filter,
      type: 'url-test',
      interval: 300,
      tolerance: 50
    };
  }

  const ICON = 'https://testingcf.jsdelivr.net/gh/Koolson/Qure@master/IconSet/Color/';
  const ICON_STASH = 'https://testingcf.jsdelivr.net/gh/shindgewongxj/WHATSINStash@master/icon/';

  /* ------------------------------------------------------------------ *
   * 1. 策略组（整体替换）
   * ------------------------------------------------------------------ */
  config['proxy-groups'] = [
    {
      name: '节点选择',
      icon: ICON + 'Proxy.png',
      type: 'select',
      proxies: [
        '自动选择', '台湾节点', '狮城节点', '日本节点',
        '美国节点', '韩国节点', '香港节点', '手动切换', 'DIRECT'
      ]
    },
    {
      name: '手动切换',
      icon: ICON_STASH + 'select.png',
      'include-all': true,
      type: 'select'
    },
    {
      name: '自动选择',
      icon: ICON + 'Auto.png',
      type: 'url-test',
      'include-all': true,
      interval: 300,
      tolerance: 50
    },
    {
      name: '电报消息',
      icon: ICON + 'Telegram.png',
      type: 'select',
      proxies: [
        '节点选择', '自动选择', '狮城节点', '台湾节点', '日本节点',
        '美国节点', '韩国节点', '香港节点', '手动切换', 'DIRECT'
      ]
    },
    {
      name: 'Antigravity',
      icon: ICON + 'Bot.png',
      type: 'select',
      'include-all': true,
      proxies: [
        '香港节点', '节点选择', '自动选择', '狮城节点', '台湾节点', '日本节点',
        '美国节点', '韩国节点', '手动切换', 'DIRECT'
      ]
    },
    {
      name: 'AI-UNHK',
      icon: ICON + 'AI.png',
      type: 'select',
      'include-all': true,
      'exclude-filter': '(?i)港|HK|hk|Hong Kong|HongKong|hongkong',
      proxies: [
        '节点选择', '自动选择', '狮城节点', '台湾节点', '日本节点',
        '美国节点', '韩国节点', '手动切换', 'DIRECT'
      ]
    },
    {
      name: '油管视频',
      icon: ICON + 'YouTube.png',
      type: 'select',
      proxies: [
        '节点选择', '自动选择', '狮城节点', '香港节点', '台湾节点',
        '日本节点', '美国节点', '韩国节点', '手动切换', 'DIRECT'
      ]
    },
    {
      name: '奈飞视频',
      icon: ICON + 'Netflix.png',
      type: 'select',
      proxies: [
        '节点选择', '自动选择', '奈飞节点', '狮城节点', '香港节点', '台湾节点',
        '日本节点', '美国节点', '韩国节点', '手动切换', 'DIRECT'
      ]
    },
    {
      name: '巴哈姆特',
      icon: ICON + 'Bahamut.png',
      type: 'select',
      proxies: ['台湾节点', '节点选择', '手动切换', 'DIRECT']
    },
    {
      name: '哔哩哔哩',
      icon: ICON + 'bilibili.png',
      type: 'select',
      proxies: ['全球直连', '台湾节点', '香港节点']
    },
    {
      name: '国外媒体',
      icon: ICON + 'ForeignMedia.png',
      type: 'select',
      proxies: [
        '节点选择', '自动选择', '香港节点', '台湾节点', '狮城节点',
        '日本节点', '美国节点', '韩国节点', '手动切换', 'DIRECT'
      ]
    },
    {
      name: '国内媒体',
      icon: ICON + 'DomesticMedia.png',
      type: 'select',
      proxies: ['DIRECT', '香港节点', '台湾节点', '狮城节点', '日本节点', '手动切换']
    },
    {
      name: '谷歌FCM',
      icon: ICON + 'Google_Search.png',
      type: 'select',
      proxies: [
        'DIRECT', '节点选择', '美国节点', '台湾节点', '狮城节点',
        '日本节点', '韩国节点', '香港节点', '手动切换'
      ]
    },
    {
      name: '微软Bing',
      icon: ICON_STASH + 'bing.png',
      type: 'select',
      proxies: [
        'DIRECT', '节点选择', '美国节点', '香港节点', '台湾节点',
        '狮城节点', '日本节点', '韩国节点', '手动切换'
      ]
    },
    {
      name: '微软云盘',
      icon: ICON + 'OneDrive.png',
      type: 'select',
      proxies: [
        'DIRECT', '节点选择', '美国节点', '香港节点', '台湾节点',
        '狮城节点', '日本节点', '韩国节点', '手动切换'
      ]
    },
    {
      name: '微软服务',
      icon: ICON + 'Microsoft.png',
      type: 'select',
      proxies: [
        '节点选择', 'DIRECT', '美国节点', '香港节点', '台湾节点',
        '狮城节点', '日本节点', '韩国节点', '手动切换'
      ]
    },
    {
      name: '苹果服务',
      icon: ICON + 'Apple.png',
      type: 'select',
      proxies: [
        'DIRECT', '节点选择', '美国节点', '香港节点', '台湾节点',
        '狮城节点', '日本节点', '韩国节点', '手动切换'
      ]
    },
    {
      name: '游戏平台',
      icon: ICON + 'Game.png',
      type: 'select',
      proxies: [
        'DIRECT', '节点选择', '美国节点', '香港节点', '台湾节点',
        '狮城节点', '日本节点', '韩国节点', '手动切换'
      ]
    },
    {
      name: '网易音乐',
      icon: ICON + 'Netease_Music.png',
      type: 'select',
      'include-all': true,
      filter: '(?i)网易|音乐|NetEase|Music',
      proxies: ['DIRECT', '节点选择', '自动选择']
    },
    {
      name: '全球直连',
      icon: ICON + 'Direct.png',
      type: 'select',
      proxies: ['DIRECT', '节点选择', '自动选择']
    },
    {
      name: '广告拦截',
      icon: ICON + 'AdBlack.png',
      type: 'select',
      proxies: ['REJECT', 'DIRECT']
    },
    {
      name: '应用净化',
      icon: ICON + 'Hijacking.png',
      type: 'select',
      proxies: ['REJECT', 'DIRECT']
    },
    {
      name: '漏网之鱼',
      icon: ICON + 'Final.png',
      type: 'select',
      proxies: [
        '节点选择', '自动选择', 'DIRECT', '香港节点', '台湾节点',
        '狮城节点', '日本节点', '美国节点', '韩国节点', '手动切换'
      ]
    },

    // ---- 地区自动测速组 ----
    autoGroup(
      '香港节点',
      ICON + 'Hong_Kong.png',
      '(?i)港|HK|hk|Hong Kong|HongKong|hongkong'
    ),
    autoGroup(
      '日本节点',
      ICON + 'Japan.png',
      '(?i)日本|川日|东京|大阪|泉日|埼玉|沪日|深日|JP|Japan'
    ),
    autoGroup(
      '美国节点',
      ICON + 'United_States.png',
      '(?i)美|波特兰|达拉斯|俄勒冈|凤凰城|费利蒙|硅谷|拉斯维加斯|洛杉矶|圣何塞|圣克拉拉|西雅图|芝加哥|US|United States'
    ),
    autoGroup(
      '台湾节点',
      ICON + 'Taiwan.png',
      '(?i)台|新北|彰化|(?:^|[^a-z])TW(?:[^a-z]|$)|Taiwan'
    ),
    autoGroup(
      '狮城节点',
      ICON + 'Singapore.png',
      '(?i)新加坡|坡|狮城|SG|Singapore'
    ),
    autoGroup(
      '韩国节点',
      ICON + 'Korea.png',
      '(?i)KR|Korea|KOR|首尔|韩|韓'
    ),
    {
      name: '奈飞节点',
      icon: ICON + 'Netflix.png',
      'include-all': true,
      filter: '(?i)NF|奈飞|解锁|Netflix|NETFLIX|Media',
      type: 'select'
    },

    // GLOBAL 总是放在最后
    {
      name: 'GLOBAL',
      icon: ICON + 'Global.png',
      'include-all': true,
      type: 'select',
      proxies: [
        '节点选择', '手动切换', '自动选择', '电报消息', 'Antigravity', 'AI-UNHK',
        '油管视频', '奈飞视频', '巴哈姆特', '哔哩哔哩', '国外媒体', '国内媒体',
        '谷歌FCM', '微软Bing', '微软云盘', '微软服务', '苹果服务', '游戏平台',
        '网易音乐', '全球直连', '广告拦截', '应用净化', '漏网之鱼',
        '香港节点', '日本节点', '美国节点', '台湾节点', '狮城节点', '韩国节点', '奈飞节点'
      ]
    }
  ];

  /* ------------------------------------------------------------------ *
   * 2. 规则集（合并进订阅原有条目，同名覆盖）
   *    想完全替换而不保留原条目时，把下一行的 Object.assign 拆成
   *    config['rule-providers'] = { ... } 即可。
   * ------------------------------------------------------------------ */
  config['rule-providers'] = Object.assign(
    {},
    config['rule-providers'] || {},
    {
      LocalAreaNetwork: provider('LocalAreaNetwork.list'),
      UnBan: provider('UnBan.list'),
      BanAD: provider('BanAD.list'),
      BanProgramAD: provider('BanProgramAD.list'),
      GoogleFCM: provider('Ruleset/GoogleFCM.list'),
      GoogleCN: provider('GoogleCN.list'),
      SteamCN: provider('Ruleset/SteamCN.list'),
      'AI-MIX': provider('Ruleset/AI.list'),
      Bing: provider('Bing.list'),
      OneDrive: provider('OneDrive.list'),
      Microsoft: provider('Microsoft.list'),
      Apple: provider('Apple.list'),
      Telegram: provider('Telegram.list'),
      OpenAi: provider('Ruleset/OpenAi.list'),
      NetEaseMusic: provider('Ruleset/NetEaseMusic.list'),
      Epic: provider('Ruleset/Epic.list'),
      Origin: provider('Ruleset/Origin.list'),
      Sony: provider('Ruleset/Sony.list'),
      Steam: provider('Ruleset/Steam.list'),
      Nintendo: provider('Ruleset/Nintendo.list'),
      YouTube: provider('Ruleset/YouTube.list'),
      Netflix: provider('Ruleset/Netflix.list'),
      Bahamut: provider('Ruleset/Bahamut.list'),
      BilibiliHMT: provider('Ruleset/BilibiliHMT.list'),
      Bilibili: provider('Ruleset/Bilibili.list'),
      ChinaMedia: provider('ChinaMedia.list'),
      ProxyMedia: provider('ProxyMedia.list'),
      ProxyGFWlist: provider('ProxyGFWlist.list'),
      ChinaDomain: provider('ChinaDomain.list', 'domain'),
      ChinaCompanyIp: provider('ChinaCompanyIp.list', 'ipcidr'),
      Download: provider('Download.list')
    }
  );

  /* ------------------------------------------------------------------ *
   * 3. 分流规则（整体替换）
   * ------------------------------------------------------------------ */
  config.rules = [
    'RULE-SET,LocalAreaNetwork,全球直连',
    'RULE-SET,UnBan,全球直连',
    'RULE-SET,BanAD,广告拦截',
    'RULE-SET,BanProgramAD,应用净化',
    'RULE-SET,GoogleFCM,谷歌FCM',
    'RULE-SET,GoogleCN,全球直连',
    // SteamPipe 下载优先直连，避免命中 Steam.list 或受「全球直连」手动切换影响。
    'DOMAIN-SUFFIX,steamcontent.com,DIRECT',
    'DOMAIN,steampipe.akamaized.net,DIRECT',
    'DOMAIN,steampipe-kr.akamaized.net,DIRECT',
    'DOMAIN,steampipe-partner.akamaized.net,DIRECT',
    'DOMAIN,steampipe.steamcontent.tnkjmec.com,DIRECT',
    'DOMAIN,dl.steam.clngaa.com,DIRECT',
    'DOMAIN,dl.steam.ksyna.com,DIRECT',
    'DOMAIN,st.dl.bscstorage.net,DIRECT',
    'DOMAIN,st.dl.eccdnx.com,DIRECT',
    'DOMAIN,st.dl.pinyuncloud.com,DIRECT',
    'DOMAIN,xz.pphimalayanrt.com,DIRECT',
    'RULE-SET,SteamCN,全球直连',
    // 商店、社区及页面静态资源独立于「游戏平台」的选择。
    'DOMAIN-SUFFIX,store.steampowered.com,节点选择',
    'DOMAIN-SUFFIX,steamcommunity.com,节点选择',
    'DOMAIN-SUFFIX,steamstatic.com,节点选择',
    'DOMAIN,steamstore-a.akamaihd.net,节点选择',
    'DOMAIN,steamcommunity-a.akamaihd.net,节点选择',
    // 优先于 AI.list 的 antigravity 关键字。共享的 Google API 按应用进程分流。
    'DOMAIN-KEYWORD,antigravity,Antigravity',
    'DOMAIN,daily-cloudcode-pa.googleapis.com,Antigravity',
    'PROCESS-NAME,Antigravity.exe,Antigravity',
    'PROCESS-PATH-REGEX,(?i)[\\\\/]antigravity( ide)?[\\\\/].*[\\\\/](language_server[^\\\\/]*|agy-desktop-helper)\\.exe$,Antigravity',
    'RULE-SET,AI-MIX,AI-UNHK',
    'RULE-SET,Bing,微软Bing',
    'RULE-SET,OneDrive,微软云盘',
    'RULE-SET,Microsoft,微软服务',
    'RULE-SET,Apple,苹果服务',
    'RULE-SET,Telegram,电报消息',
    // 保留 OpenAi.list 独有的匹配项，统一使用 AI-UNHK。
    'RULE-SET,OpenAi,AI-UNHK',
    'RULE-SET,NetEaseMusic,网易音乐',
    'RULE-SET,Epic,游戏平台',
    'RULE-SET,Origin,游戏平台',
    'RULE-SET,Sony,游戏平台',
    'RULE-SET,Steam,游戏平台',
    'RULE-SET,Nintendo,游戏平台',
    'RULE-SET,YouTube,油管视频',
    'RULE-SET,Netflix,奈飞视频',
    'RULE-SET,Bahamut,巴哈姆特',
    'RULE-SET,BilibiliHMT,哔哩哔哩',
    'RULE-SET,Bilibili,哔哩哔哩',
    'RULE-SET,ChinaMedia,国内媒体',
    'RULE-SET,ProxyMedia,国外媒体',
    'RULE-SET,ProxyGFWlist,节点选择',
    'RULE-SET,ChinaDomain,全球直连',
    'RULE-SET,ChinaCompanyIp,全球直连',
    'RULE-SET,Download,全球直连',
    'GEOIP,CN,全球直连',
    'MATCH,漏网之鱼'
  ];

  return config;
}
