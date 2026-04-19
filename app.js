const devices = [
  { id: "EQ-2001", name: "冷却塔巡检", type: "冷却塔", status: "停机", maintenance: "2026-04-24", history: ["2026-03-15：未加固平台"], },
  { id: "EQ-2002", name: "空压机维护", type: "空压机", status: "运行中", maintenance: "2026-05-01", history: ["2026-02-11：未锁压缩机"], },
  { id: "EQ-2003", name: "冰水机大修", type: "冰水机", status: "停机", maintenance: "2026-05-10", history: ["2025-12-08：冷媒泄漏未处理"], },
  { id: "EQ-2004", name: "空调风柜检修", type: "空调风柜", status: "停机", maintenance: "2026-04-30", history: ["2026-01-21：未清灰尘"], },
  { id: "EQ-2005", name: "循环水泵维护", type: "水泵", status: "运行中", maintenance: "2026-05-12", history: ["2026-03-02：未验电"], },
  { id: "EQ-2006", name: "低压电房巡检", type: "低压电房", status: "运行中", maintenance: "2026-05-20", history: ["2026-02-28：有裸露线缆"], },
  { id: "EQ-2007", name: "高压电房检修", type: "高压电房", status: "停机", maintenance: "2026-04-29", history: ["2025-11-18：未佩戴绝缘手套"], },
  { id: "EQ-2008", name: "变压器房巡检", type: "变压器房", status: "运行中", maintenance: "2026-05-22", history: ["2026-03-19：未做防爆措施"], },
  { id: "OP-3001", name: "有限空间作业", type: "有限空间作业", status: "停机", maintenance: "2026-06-01", history: ["2026-01-09：未气体检测"], },
  { id: "OP-3002", name: "动火作业", type: "动火作业", status: "停机", maintenance: "2026-06-05", history: ["2026-02-05：未设隔离区"], },
  { id: "OP-3003", name: "高空作业", type: "高空作业", status: "停机", maintenance: "2026-06-08", history: ["2026-03-04：未系安全带"], },
  { id: "OP-3004", name: "起重吊装", type: "起重吊装", status: "停机", maintenance: "2026-06-10", history: ["2025-12-30：未设置警戒区"], },
  { id: "OP-3005", name: "土石方与高边坡作业", type: "土石方与高边坡作业", status: "停机", maintenance: "2026-06-12", history: ["2026-02-17：边坡未加固"], },
  { id: "OP-3006", name: "临时用电与带电作业", type: "临时用电与带电作业", status: "运行中", maintenance: "2026-06-15", history: ["2026-01-22：临时线路裸露"], },
  { id: "OP-3007", name: "高支模与脚手架", type: "高支模与脚手架", status: "停机", maintenance: "2026-06-18", history: ["2026-03-28：脚手架未扣件"], },
  { id: "OP-3008", name: "压力容器作业", type: "压力容器作业", status: "停机", maintenance: "2026-06-20", history: ["2026-02-12：未做压力试验"], },
  { id: "OP-3009", name: "各类作业", type: "各类作业", status: "停机", maintenance: "2026-06-25", history: ["2026-04-02：常规风险未评估"], },
];

function evaluateRisk(device) {
  const riskMap = {
    "冷却塔": { level: "中", ppe: ["安全帽", "防护手套", "防护眼镜"], detail: ["1. 高处坠落（塔体检修、填料更换时）", "2. 机械伤害（风机叶片、电机运转时接触）", "3. 触电（电机、电气控制箱漏电，潮湿环境加剧风险）", "4. 溺水（塔内积水、清淤作业时）", "5. 物体打击（部件松动坠落、工具掉落）", "6. 中毒窒息（填料老化、积水滋生有害气体，密闭/半密闭环境作业）", "7. 火灾（电气线路老化、润滑油泄漏）", "8. 设备损坏（风机故障、填料坍塌、管道泄漏）", "9. 滑倒摔伤（塔体平台、走道潮湿结露）"] },
    "空压机": { level: "中", ppe: ["安全帽", "防护耳罩", "防护手套"], detail: ["1. 爆炸（储气罐超压、安全阀失效，属于压力容器相关风险）", "2. 机械伤害（主机、皮带、联轴器运转时接触挤压）", "3. 触电（电机、电控系统漏电）", "4. 灼烫（高温排气口、机体表面，压缩空气高温喷射）", "5. 噪声伤害（设备运行噪声超标）", "6. 气体泄漏（压缩空气泄漏伤人、管道爆裂）", "7. 油污染（润滑油泄漏，污染环境及设备）", "8. 设备卡涩、停机故障（影响生产配套）", "9. 检修时高处坠落（顶部检修、管道维护）"] },
    "冰水机": { level: "中", ppe: ["安全帽", "防护手套", "防护眼镜"], detail: ["1. 触电（电机、电控系统、制冷剂加注设备漏电）", "2. 窒息/中毒（制冷剂泄漏，如R22、R410A等，密闭环境积聚）", "3. 机械伤害（压缩机、风机运转部件接触）", "4. 灼烫（高温管路、冷凝器表面）", "5. 冻伤（制冷剂泄漏喷射接触皮肤）", "6. 设备泄漏（冷媒、冷冻油泄漏，污染环境）", "7. 压力冲击（管路压力异常，导致爆裂）", "8. 高处坠落（顶部检修、管道维护）", "9. 火灾（电气线路老化、冷冻油泄漏遇明火）"] },
    "空调风柜": { level: "中", ppe: ["安全帽", "防护手套", "防护眼镜"], detail: ["1. 触电（电机、电控箱、风机漏电，潮湿环境加剧）", "2. 机械伤害（风机叶片、皮带运转时接触）", "3. 高处坠落（风柜安装、检修时，尤其是吊顶式风柜）", "4. 物体打击（风柜部件、滤网、工具掉落）", "5. 粉尘/有害气体（滤网积尘、内部滋生霉菌，送风污染）", "6. 设备故障（风机卡涩、电机烧毁，影响通风）", "7. 夹伤（检修时风机误启动，夹伤手部）", "8. 滑倒摔伤（检修平台、地面潮湿）"] },
    "水泵": { level: "中", ppe: ["安全帽", "防护手套"], detail: ["1. 机械伤害（叶轮、联轴器、皮带运转接触，检修时误启动）", "2. 触电（电机、电控系统漏电，潮湿环境作业）", "3. 漏水伤人（管道、泵体泄漏，高压水喷射）", "4. 高处坠落（水泵安装在高架平台、屋顶时检修）", "5. 物体打击（管道部件、工具掉落）", "6. 设备损坏（叶轮磨损、泵体开裂，导致停机）", "7. 溺水（水池内水泵检修时，意外落水）", "8. 噪声伤害（水泵运行噪声超标）", "9. 夹伤、砸伤（检修时部件拆卸、搬运）"] },
    "低压电房": { level: "高", ppe: ["绝缘手套", "安全帽", "防护眼镜", "防护靴"], detail: ["1. 触电（配电柜、开关、电缆漏电，操作不当）", "2. 火灾（电气线路老化、短路、过载，电缆起火）", "3. 电弧灼伤（开关操作时产生电弧）", "4. 物体打击（配电柜部件松动坠落、工具掉落）", "5. 窒息（电房密闭、通风不良，电缆绝缘层老化释放有害气体）", "6. 设备故障（开关失灵、配电柜损坏，导致停电）", "7. 误操作风险（倒闸操作不当，引发短路、触电）", "8. 高温中暑（电房通风差、设备散热，夏季高温环境）"] },
    "高压电房": { level: "高", ppe: ["绝缘手套", "安全帽", "防护眼镜", "防护靴", "绝缘靴"], detail: ["1. 高压触电（高压柜、断路器、电缆漏电，操作不当后果严重）", "2. 电弧爆炸/灼伤（高压操作时产生电弧，引发爆炸、灼伤）", "3. 火灾（高压电缆、配电柜短路、过载，火势蔓延快）", "4. 设备爆炸（高压断路器、互感器故障爆炸）", "5. 误操作风险（倒闸操作、接地操作不当，引发电网事故）", "6. 窒息（电房密闭、通风不良，有害气体积聚）", "7. 高处坠落（高压柜顶部检修、电缆桥架维护）", "8. 噪声伤害（高压设备运行噪声）", "9. 辐射伤害（高压设备产生的电磁辐射）"] },
    "变压器房": { level: "高", ppe: ["绝缘手套", "安全帽", "防护眼镜", "防护靴"], detail: ["1. 高压触电（变压器接线端、电缆漏电，检修操作不当）", "2. 火灾（变压器油泄漏、过载、短路，引发火灾）", "3. 爆炸（变压器油燃烧、内部故障，引发爆炸）", "4. 灼烫（变压器外壳高温，接触烫伤）", "5. 窒息（变压器房密闭、通风不良，绝缘油挥发气体积聚）", "6. 设备故障（变压器损坏、短路，导致停电）", "7. 噪声伤害（变压器运行噪声超标）", "8. 高处坠落（变压器顶部检修、电缆桥架维护）", "9. 油污染（变压器油泄漏，污染环境）"] },
    "有限空间作业": { level: "高", ppe: ["安全帽", "呼吸防护", "防护手套", "防护靴"], detail: ["1. 中毒窒息（有限空间内有害气体积聚，如硫化氢、一氧化碳、甲烷等）", "2. 缺氧（空间密闭，氧气含量低于19.5%，导致窒息）", "3. 火灾爆炸（空间内易燃易爆气体积聚，遇明火、电火花）", "4. 溺水（有限空间内有积水、积液时）", "5. 坍塌（有限空间壁体、顶部坍塌，掩埋作业人员）", "6. 触电（有限空间内临时用电漏电，潮湿环境加剧）", "7. 物体打击（外部物体掉落至有限空间内）", "8. 机械伤害（有限空间内作业工具误操作）", "9. 救援不当（盲目施救，导致二次伤害）"] },
    "动火作业": { level: "高", ppe: ["安全帽", "防火服", "防护手套", "防护眼镜"], detail: ["1. 火灾（动火点附近有易燃易爆物品、易燃气体泄漏，引发火灾）", "2. 爆炸（易燃易爆气体、粉尘积聚，遇明火爆炸）", "3. 灼烫（火焰、高温熔渣烫伤皮肤、灼伤衣物）", "4. 中毒窒息（动火产生有毒有害烟气，如焊接烟气，密闭环境积聚）", "5. 物体打击（动火时部件、熔渣掉落伤人）", "6. 触电（动火工具漏电，尤其是潮湿环境作业）", "7. 火灾蔓延（火势扩散至周边设备、易燃物料）", "8. 二次火灾（动火后遗留火种，引发后续火灾）", "9. 辐射伤害（焊接时产生的电弧辐射）"] },
    "高空作业": { level: "高", ppe: ["安全帽", "安全带", "防护手套", "防护靴"], detail: ["1. 高处坠落（脚手架、吊篮、平台失稳，防护措施缺失，人员失足）", "2. 物体打击（作业工具、部件、物料掉落，砸伤下方人员）", "3. 触电（高空作业靠近高压线路、电气设备，触电伤人）", "4. 机械伤害（高空作业时使用的机械、工具误操作）", "5. 滑倒摔伤（高空平台、走道潮湿、有油污）", "6. 中暑（高空作业夏季高温、通风差）", "7. 风害（高空风力较大，导致人员失稳、工具掉落）", "8. 吊装伤害（高空吊装作业时，吊物掉落、绳索断裂）", "9. 救援不当（高处坠落人员救援不规范，导致二次伤害）"] },
    "起重吊装": { level: "高", ppe: ["安全帽", "防护靴", "防护手套", "安全带"], detail: ["1. 吊物坠落（钢丝绳断裂、吊钩损坏、捆绑不牢固，吊物掉落伤人）", "2. 设备倾覆（起重机超载、支腿不稳、地基松软，导致倾覆）", "3. 物体打击（吊物摆动、部件掉落，砸伤作业人员）", "4. 机械伤害（起重机运转部件、钢丝绳接触挤压）", "5. 触电（起重机靠近高压线路，触电伤人）", "6. 高处坠落（起重机顶部检修、操作人员高处失足）", "7. 挤压伤害（吊物与周边设备、墙体挤压人员）", "8. 吊装失控（指挥不当、操作失误，导致吊物失控）", "9. 设备损坏（起重机部件故障、钢丝绳磨损，导致设备损坏）"] },
    "土石方与高边坡作业": { level: "高", ppe: ["安全帽", "防护靴", "防护手套", "护目镜"], detail: ["1. 坍塌（边坡失稳、土方坍塌，掩埋作业人员、设备）", "2. 滑坡、泥石流（高边坡、不良地质区域，雨水冲刷引发）", "3. 机械伤害（挖掘机、装载机等设备运转时接触、挤压）", "4. 物体打击（土方、石块滚落，砸伤作业人员）", "5. 高处坠落（高边坡作业时失足坠落）", "6. 触电（作业设备、临时用电漏电）", "7. 机械倾覆（挖掘机、装载机等设备在边坡作业时失稳倾覆）", "8. 掩埋（土方坍塌掩埋设备、人员）", "9. 粉尘污染（土石方开挖产生粉尘，危害健康）"] },
    "临时用电与带电作业": { level: "高", ppe: ["绝缘手套", "安全帽", "防护眼镜", "防护靴"], detail: ["1. 触电（临时线路漏电、接地不良、违规接线，带电作业操作不当）", "2. 火灾（临时线路短路、过载，电缆老化，接触不良起火）", "3. 电弧灼伤（带电作业、线路短路时产生电弧）", "4. 设备损坏（临时用电设备故障，带电作业损坏电气设备）", "5. 误操作风险（带电作业、倒闸操作不当，引发短路、触电）", "6. 跨步电压触电（临时线路接地不良，产生跨步电压）", "7. 雷击（临时线路未做防雷措施，雷击引发触电、火灾）", "8. 漏电伤人（潮湿环境、水下临时用电，漏电风险加剧）", "9. 电网事故（带电作业失误，引发大面积停电）"] },
    "高支模与脚手架": { level: "高", ppe: ["安全帽", "安全带", "防护手套", "防护靴"], detail: ["1. 坍塌（支架失稳、脚手架搭设不规范、超载，导致坍塌）", "2. 高处坠落（脚手架、支模平台防护缺失，人员失足）", "3. 物体打击（脚手架部件、工具、物料掉落，砸伤下方人员）", "4. 机械伤害（搭设、拆除时使用的机械误操作）", "5. 触电（脚手架、支模靠近高压线路，触电伤人）", "6. 滑倒摔伤（脚手架、平台潮湿、有油污）", "7. 支架变形（支模支架受力不均，导致变形、坍塌）", "8. 拆除事故（脚手架、支模拆除顺序不当，引发坍塌）", "9. 风害（高处脚手架受风力影响，失稳坍塌）"] },
    "压力容器作业": { level: "高", ppe: ["安全帽", "防护手套", "防护眼镜", "防护靴"], detail: ["1. 爆炸（压力容器超压、安全阀失效、壁厚腐蚀，引发爆炸）", "2. 泄漏（介质泄漏，如蒸汽、压缩空气、危化品，伤人、污染）", "3. 灼烫（高温介质泄漏、容器表面高温，接触烫伤）", "4. 冻伤（低温介质泄漏，如制冷剂，接触冻伤）", "5. 中毒窒息（有毒介质泄漏，密闭环境积聚）", "6. 机械伤害（压力容器检修时，部件拆卸、搬运伤人）", "7. 触电（压力容器附属电气设备漏电）", "8. 设备损坏（压力容器腐蚀、裂纹，导致设备失效）", "9. 压力冲击（介质压力骤升骤降，导致容器损坏、泄漏）"] },
    "各类作业": { level: "中", ppe: ["安全帽", "防护手套", "防护眼镜"], detail: ["1. 常见机械伤害", "2. 物料碰撞", "3. 一般作业环境危险"] },
  };
  return riskMap[device.type] || { level: "中", ppe: ["安全帽", "防护手套"], detail: ["常规风险评估", "佩戴基本 PPE", "注意现场环境"] };
}

const issueStatus = { complete: 10, pending: 5, overdue: 3 };
const trainingStatus = { complete: 18, pending: 6, overdue: 1 };

const lotoModelSteps = [
  { id: "prep", label: "流程前置：作业准备与风险识别" },
  { id: "comm", label: "步骤一：告知沟通，全员知晓" },
  { id: "stop", label: "步骤二：设备停机，规范操作" },
  { id: "isolate", label: "步骤三：能量隔离，物理阻断" },
  { id: "lock", label: "步骤四：上锁挂牌，双重防护" },
  { id: "release", label: "步骤五：释放残余能量，验证隔离效果" },
  { id: "work", label: "步骤六：作业实施，全程管控" },
  { id: "finish", label: "步骤七：作业完成，解锁恢复，闭环确认" },
];

const state = {
  selectedDevice: null,
  signer: "",
  watcher: "",
  ppePhotos: [],
  ppeChecked: [],
  ppeRecognized: [],
  needsLoto: false,
  lotoStepsChecked: {},
  lotoPhotos: [],
  supervisorDecision: null,
  supervisorSignature: "",
  startTime: null,
  incidentObserved: "否",
  endTime: null,
};

const workflowContainer = document.getElementById("workflow");

function render() {
  workflowContainer.innerHTML = `
    <div class="card">
      <h3>第一步：作业前风险确认</h3>
      <div class="grid grid-2">
        <div>
          <label for="device-select">选择设备 / 扫码</label>
          <select id="device-select">
            <option value="">请选择设备</option>
            ${devices
              .map(
                (device) =>
                  `<option value="${device.id}">${device.id} - ${device.name}</option>`
              )
              .join("")}
          </select>
        </div>
        <div>
          <label>设备状态</label>
          <div id="device-status">请选择设备查看</div>
        </div>
      </div>
      <div class="log-panel" id="device-info"></div>
      <div class="grid grid-2">
        <div>
          <label>作业人签名</label>
          <input id="signer" placeholder="输入姓名确认风险" />
        </div>
        <div>
          <label>监护人签名</label>
          <input id="watcher" placeholder="输入姓名确认风险" />
        </div>
      </div>
      <button id="save-risk">保存风险确认</button>
    </div>

    <div class="card">
      <h3>第二步：PPE确认</h3>
      <p>请上传 PPE 照片，并与所需 PPE 清单进行比对。</p>
      <div class="grid grid-2">
        <div>
          <label>所需 PPE 清单</label>
          <div id="ppe-list"></div>
        </div>
        <div>
          <label>上传 PPE 照片</label>
          <input type="file" id="ppe-upload" accept="image/*" multiple />
          <div class="image-preview" id="ppe-preview"></div>
        </div>
      </div>
      <button id="validate-ppe">验证 PPE</button>
      <div id="ppe-confirmation" class="status-label"></div>
      <div id="ppe-result"></div>
    </div>

    <div class="card">
      <h3>第三步：LOTO</h3>
      <div class="loto-toggle">
        <label>
          <input type="checkbox" id="needs-loto" /> 作业是否需要 LOTO
        </label>
      </div>
      <div class="loto-steps" id="loto-steps-container" style="display: none;">
        <div class="loto-step">
          <span>流程前置：作业准备与风险识别</span>
          <input type="checkbox" data-step="prep" />
        </div>
        <div class="loto-step">
          <span>步骤一：告知沟通，全员知晓</span>
          <input type="checkbox" data-step="comm" />
        </div>
        <div class="loto-step">
          <span>步骤二：设备停机，规范操作</span>
          <input type="checkbox" data-step="stop" />
        </div>
        <div class="loto-step">
          <span>步骤三：能量隔离，物理阻断</span>
          <input type="checkbox" data-step="isolate" />
        </div>
        <div class="loto-step">
          <span>步骤四：上锁挂牌，双重防护</span>
          <input type="checkbox" data-step="lock" />
        </div>
        <div class="loto-step">
          <span>步骤五：释放残余能量，验证隔离效果</span>
          <input type="checkbox" data-step="release" />
        </div>
        <div class="loto-step">
          <span>步骤六：作业实施，全程管控</span>
          <input type="checkbox" data-step="work" />
        </div>
        <div class="loto-step">
          <span>步骤七：作业完成，解锁恢复，闭环确认</span>
          <input type="checkbox" data-step="finish" />
        </div>
      </div>
      <div class="grid grid-2">
        <div>
          <label>上传 LOTO 后的图片</label>
          <input type="file" id="loto-upload" accept="image/*" multiple />
          <div class="image-preview" id="loto-preview"></div>
        </div>
        <div>
          <button id="generate-loto">生成 LOTO 确认单</button>
          <div class="log-panel" id="loto-confirm"></div>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>第四步：主管审核</h3>
      <div class="grid grid-2">
        <div>
          <button id="approve">批准</button>
          <button id="reject">驳回</button>
          <button id="revise">退回修改</button>
        </div>
        <div>
          <label>风险等级</label>
          <select id="risk-level">
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
          <label>主管签名确认</label>
          <input type="text" id="supervisor-signature" placeholder="请输入主管姓名" />
        </div>
      </div>
      <div id="supervisor-result"></div>
    </div>

    <div class="card">
      <h3>第五步：过程管控</h3>
      <div class="grid grid-2">
        <div>
          <button id="start-work">开始作业</button>
          <button id="end-work">结束作业</button>
        </div>
        <div>
          <label>是否出现未遂事件</label>
          <select id="incident-observed">
            <option value="否">否</option>
            <option value="是">是</option>
          </select>
        </div>
      </div>
      <div class="log-panel" id="process-log"></div>
    </div>

    <div class="card">
      <h3>第六步：流程闭环</h3>
      <button id="generate-report">生成作业全流程台账</button>
      <div class="log-panel" id="report-log"></div>
    </div>
  `;

  bindEvents();
  renderDeviceInfo();
  renderPPEList();
  renderCharts();
}

function bindEvents() {
  document.getElementById("device-select").addEventListener("change", handleDeviceSelection);
  document.getElementById("save-risk").addEventListener("click", saveRiskConfirmation);
  document.getElementById("ppe-upload").addEventListener("change", handlePPEUpload);
  document.getElementById("ppe-preview").addEventListener("click", handlePPEPreviewAction);
  document.getElementById("ppe-preview").addEventListener("change", handlePPEPreviewAction);
  document.getElementById("validate-ppe").addEventListener("click", validatePPE);
  document.getElementById("needs-loto").addEventListener("change", handleNeedsLotoChange);
  document.getElementById("loto-upload").addEventListener("change", handleLotoUpload);
  document.getElementById("loto-preview").addEventListener("click", handleLotoPreviewAction);
  document.querySelectorAll(".loto-steps input[type='checkbox']").forEach((checkbox) => {
    checkbox.addEventListener("change", handleLotoStepChange);
  });
  document.getElementById("generate-loto").addEventListener("click", generateLotoConfirmation);
  document.getElementById("approve").addEventListener("click", () => supervisorDecision("批准"));
  document.getElementById("reject").addEventListener("click", () => supervisorDecision("驳回"));
  document.getElementById("revise").addEventListener("click", () => supervisorDecision("退回修改"));
  document.getElementById("start-work").addEventListener("click", startWork);
  document.getElementById("end-work").addEventListener("click", endWork);
  document.getElementById("incident-observed").addEventListener("change", (event) => {
    state.incidentObserved = event.target.value;
    renderProcessLog();
  });
  document.getElementById("generate-report").addEventListener("click", generateReport);
  // 使用事件委托绑定动态按钮
  document.getElementById("workflow").addEventListener("click", function(e) {
    if (e.target.id === "generate-report") {
      generateReport();
    }
  });
}

function handleDeviceSelection(event) {
  const deviceId = event.target.value;
  state.selectedDevice = devices.find((item) => item.id === deviceId) || null;
  document.getElementById("signer").value = "";
  document.getElementById("watcher").value = "";
  renderDeviceInfo();
}

function renderDeviceInfo() {
  const info = document.getElementById("device-info");
  const status = document.getElementById("device-status");
  if (!state.selectedDevice) {
    info.innerHTML = "请选择设备后查看风险与历史记录。";
    status.textContent = "等待设备选择";
    return;
  }

  const riskInfo = evaluateRisk(state.selectedDevice);
  const requiredPPE = state.selectedDevice.requiredPPE || riskInfo.ppe;
  status.innerHTML = `${state.selectedDevice.status} / 维保期：${state.selectedDevice.maintenance} / 风险等级：${riskInfo.level}`;
  const overdue = new Date(state.selectedDevice.maintenance) < new Date();
  if (overdue) {
    status.innerHTML += " <span class='status-pill danger'>已超期</span>";
  }

  info.innerHTML = `
    <div class="device-info-grid">
      <div class="device-info-left">
        <p><strong>设备类型：</strong>${state.selectedDevice.type}</p>
        <p><strong>风险等级：</strong>${riskInfo.level}</p>
        <p><strong>PPE 清单：</strong>${requiredPPE.join("、")}</p>
        <p><strong>历史违规：</strong></p>
        <ul>${state.selectedDevice.history.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="device-info-right">
        <p><strong>风险识别：</strong></p>
        <ul>${riskInfo.detail.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
    </div>
  `;
}

function saveRiskConfirmation() {
  state.signer = document.getElementById("signer").value.trim();
  state.watcher = document.getElementById("watcher").value.trim();
  const result = [];
  if (!state.selectedDevice) result.push("需先选择设备。");
  if (!state.signer) result.push("请填写作业人员签名。");
  if (!state.watcher) result.push("请填写监护人签名。");
  const panel = document.getElementById("device-info");
  if (result.length) {
    panel.innerHTML += `<p class='status-pill danger'>${result.join(" ")}</p>`;
    return;
  }
  panel.innerHTML += `<p class='status-pill ok'>风险确认已保存，作业人员：${state.signer}，监护人：${state.watcher}</p>`;
}

function renderPPEList() {
  const list = document.getElementById("ppe-list");
  if (!state.selectedDevice) {
    list.innerHTML = `<ul><li>请选择设备查看 PPE 清单</li></ul>`;
    return;
  }
  const required = evaluateRisk(state.selectedDevice).ppe;
  list.innerHTML = `<ul>${required.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function recognizePPEFromFileName(fileName) {
  const name = fileName.toLowerCase();
  const rules = [
    { keywords: ["安全帽"], label: "安全帽" },
    { keywords: ["防护耳罩", "耳罩"], label: "防护耳罩" },
    { keywords: ["护目镜", "眼镜", "护目", "goggles"], label: "护目镜" },
    { keywords: ["防护手套", "手套", "gloves"], label: "防护手套" },
    { keywords: ["绝缘手套", "insulated gloves"], label: "绝缘手套" },
    { keywords: ["绝缘靴", "insulated boots"], label: "绝缘靴" },
    { keywords: ["防护靴", "靴", "boots"], label: "防护靴" },
    { keywords: ["安全带", "harness"], label: "安全带" },
    { keywords: ["防火服", "fire suit"], label: "防火服" },
    { keywords: ["呼吸防护", "口罩", "呼吸", "mask"], label: "呼吸防护" },
  ];
  for (const rule of rules) {
    if (rule.keywords.some((keyword) => name.includes(keyword))) {
      return rule.label;
    }
  }
  return null;
}

function getPPEOptions() {
  return [
    "安全帽",
    "防护耳罩",
    "护目镜",
    "防护手套",
    "绝缘手套",
    "绝缘靴",
    "防护靴",
    "安全带",
    "防火服",
    "呼吸防护",
  ];
}

function updatePPEPreview() {
  const preview = document.getElementById("ppe-preview");
  if (!state.ppePhotos.length) {
    preview.innerHTML = "";
    return;
  }
  preview.innerHTML = state.ppePhotos
    .map(
      (photo, index) => `
        <div class="image-item">
          <img src="${photo.previewUrl}" alt="${photo.file.name}" />
          <div class="image-item-meta">
            <p>${photo.file.name}</p>
            <p>${photo.recognized ? `识别为：${photo.recognized}` : "未识别 PPE，请选择"}</p>
          </div>
          <select class="image-select" data-index="${index}">
            <option value="">选择 PPE 类型</option>
            ${getPPEOptions()
              .map(
                (option) =>
                  `<option value="${option}" ${photo.recognized === option ? "selected" : ""}>${option}</option>`
              )
              .join("")}
          </select>
          <button class="image-delete" type="button" data-index="${index}">删除</button>
        </div>
      `
    )
    .join("");
}

function deletePPEPhoto(index) {
  const removed = state.ppePhotos.splice(index, 1)[0];
  if (removed && removed.previewUrl) {
    URL.revokeObjectURL(removed.previewUrl);
  }
  updatePPEPreview();
  renderPPEConfirmation();
  document.getElementById("ppe-result").innerHTML = "";
}

function handlePPEPreviewAction(event) {
  const target = event.target;
  if (target.matches(".image-delete")) {
    const index = Number(target.dataset.index);
    deletePPEPhoto(index);
    return;
  }
  if (target.matches(".image-select")) {
    const index = Number(target.dataset.index);
    state.ppePhotos[index].recognized = target.value || null;
    renderPPEConfirmation();
    document.getElementById("ppe-result").innerHTML = "";
  }
}

function renderPPEConfirmation() {
  const confirmation = document.getElementById("ppe-confirmation");
  if (!state.ppePhotos.length) {
    confirmation.innerHTML = "";
    return;
  }
  const recognizedItems = [
    ...new Set(
      state.ppePhotos.map((item) => item.recognized).filter(Boolean)
    ),
  ];
  confirmation.innerHTML = `<span class="status-pill ${
    recognizedItems.length ? "ok" : "warn"
  }">已识别 PPE：${recognizedItems.length ? recognizedItems.join("、") : "未识别任何 PPE"}</span>`;
}

function handlePPEUpload(event) {
  const files = Array.from(event.target.files);
  const newPhotos = files.map((file) => ({
    file,
    previewUrl: URL.createObjectURL(file),
    recognized: recognizePPEFromFileName(file.name),
  }));
  state.ppePhotos = [...state.ppePhotos, ...newPhotos];
  updatePPEPreview();
  renderPPEConfirmation();
  event.target.value = "";
}

function validatePPE() {
  const panel = document.getElementById("ppe-result");
  if (!state.selectedDevice) {
    panel.innerHTML = "请先选择设备。";
    return;
  }
  if (!state.ppePhotos.length) {
    panel.innerHTML = "请上传 PPE 照片。";
    return;
  }
  const required = new Set(evaluateRisk(state.selectedDevice).ppe);
  const recognized = new Set(
    state.ppePhotos.map((photo) => photo.recognized).filter(Boolean)
  );
  const missing = [...required].filter((item) => !recognized.has(item));
  const unrecognizedFiles = state.ppePhotos
    .filter((photo) => !photo.recognized)
    .map((photo) => photo.file.name);

  if (missing.length) {
    panel.innerHTML = `<span class='status-pill warn'>缺少 PPE：${missing.join("、")}。</span>`;
  } else {
    panel.innerHTML = `<span class='status-pill ok'>PPE 验证通过，已匹配全部必需 PPE。</span>`;
  }
  if (unrecognizedFiles.length) {
    panel.innerHTML += `<p>未识别图片：${unrecognizedFiles.join("、")}</p>`;
  }
  renderPPEConfirmation();
}

function handleNeedsLotoChange(event) {
  const needsLoto = event.target.checked;
  state.needsLoto = needsLoto;
  const container = document.getElementById("loto-steps-container");
  container.style.display = needsLoto ? "grid" : "none";
  if (!needsLoto) {
    // Reset all LOTO steps when unchecked
    Object.keys(state.lotoStepsChecked).forEach(key => {
      state.lotoStepsChecked[key] = false;
    });
    document.querySelectorAll(".loto-steps input[type='checkbox']").forEach(checkbox => {
      checkbox.checked = false;
    });
  }
}

function updateLotoPreview() {
  const preview = document.getElementById("loto-preview");
  if (!state.lotoPhotos.length) {
    preview.innerHTML = "";
    return;
  }
  preview.innerHTML = state.lotoPhotos
    .map(
      (photo, index) => `
        <div class="image-item">
          <img src="${photo.previewUrl}" alt="${photo.file.name}" />
          <div class="image-item-meta">
            <p>${photo.file.name}</p>
          </div>
          <button class="image-delete" type="button" data-index="${index}">删除</button>
        </div>
      `
    )
    .join("");
}

function deleteLotoPhoto(index) {
  const removed = state.lotoPhotos.splice(index, 1)[0];
  if (removed && removed.previewUrl) {
    URL.revokeObjectURL(removed.previewUrl);
  }
  updateLotoPreview();
}

function handleLotoPreviewAction(event) {
  const target = event.target;
  if (target.matches(".image-delete")) {
    const index = Number(target.dataset.index);
    deleteLotoPhoto(index);
  }
}

function handleLotoUpload(event) {
  const files = Array.from(event.target.files);
  const newPhotos = files.map((file) => ({
    file,
    previewUrl: URL.createObjectURL(file),
  }));
  state.lotoPhotos = [...state.lotoPhotos, ...newPhotos];
  updateLotoPreview();
  event.target.value = "";
}








function generateLotoConfirmation() {
  const panel = document.getElementById("loto-confirm");
  if (!state.needsLoto) {
    panel.innerHTML = `<span class='status-pill ok'>作业不需要 LOTO，已跳过。</span>`;
    return;
  }
  const allStepsChecked = Object.values(state.lotoStepsChecked).every(checked => checked);
  if (!allStepsChecked) {
    panel.innerHTML = `<span class='status-pill danger'>请勾选所有 LOTO 步骤。</span>`;
    return;
  }
  if (!state.lotoPhotos.length) {
    panel.innerHTML = `<span class='status-pill danger'>请上传 LOTO 后的图片。</span>`;
    return;
  }
  panel.innerHTML = `
    <p>LOTO 确认单生成成功。</p>
    <p>时间：${new Date().toLocaleString()}</p>
    <p>已勾选步骤：${Object.keys(state.lotoStepsChecked).filter(key => state.lotoStepsChecked[key]).length} / ${Object.keys(state.lotoStepsChecked).length}</p>
    <p>已上传图片：${state.lotoPhotos.map((file) => file.file.name).join("，")}</p>
  `;
}

function supervisorDecision(decision) {
  const level = document.getElementById("risk-level").value;
  const signature = document.getElementById("supervisor-signature").value.trim();
  
  if (!signature) {
    const panel = document.getElementById("supervisor-result");
    panel.innerHTML = `<span class='status-pill danger'>请填写主管签名。</span>`;
    return;
  }
  
  state.supervisorDecision = decision;
  state.supervisorSignature = signature;
  
  const panel = document.getElementById("supervisor-result");
  const title = decision === "批准" ? "审批通过" : decision === "驳回" ? "已驳回" : "退回修改";
  panel.innerHTML = `<span class='status-pill ${decision === "批准" ? "ok" : "warn"}'>主管 ${title}（风险等级：${level}，签名：${signature}）</span>`;
}

function startWork() {
  state.startTime = new Date();
  renderProcessLog();
}

function endWork() {
  if (!state.startTime) {
    alert("请先开始作业。");
    return;
  }
  state.endTime = new Date();
  renderProcessLog();
}

function renderProcessLog() {
  const panel = document.getElementById("process-log");
  panel.innerHTML = `
    <p>作业开始时间：${state.startTime ? state.startTime.toLocaleString() : "未开始"}</p>
    <p>作业结束时间：${state.endTime ? state.endTime.toLocaleString() : "未结束"}</p>
    <p>是否出现未遂事件：${state.incidentObserved}</p>
  `;
}

function generateReport() {
  console.log("generateReport called");
  const html = `
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8">
      <title>EHS 作业全流程台账</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        h1 { color: #333; }
        ul { list-style-type: none; padding: 0; }
        li { margin: 10px 0; }
        img { max-width: 200px; margin: 10px; }
      </style>
    </head>
    <body>
      <h1>EHS 作业全流程台账</h1>
      <ul>
        <li><strong>设备：</strong>${state.selectedDevice ? state.selectedDevice.id : "未选择"}</li>
        <li><strong>作业人员：</strong>${state.signer || "未签名"}</li>
        <li><strong>监护人：</strong>${state.watcher || "未签名"}</li>
        <li><strong>PPE 图片：</strong>${state.ppePhotos.length ? state.ppePhotos.map((photo, index) => `<img src="${photo.url}" alt="PPE ${index + 1}">`).join("") : "未上传"}</li>
        <li><strong>LOTO 步骤：</strong>${state.needsLoto ? `已完成 ${Object.values(state.lotoStepsChecked).filter(Boolean).length}/${Object.keys(state.lotoStepsChecked).length} 步` : "不需要 LOTO"}</li>
        <li><strong>LOTO 图片：</strong>${state.lotoPhotos.length ? state.lotoPhotos.map((photo, index) => `<img src="${photo.url}" alt="LOTO ${index + 1}">`).join("") : "未上传"}</li>
        <li><strong>主管审核：</strong>${state.supervisorDecision || "未审核"}${state.supervisorSignature ? `（主管签名：${state.supervisorSignature}）` : ""}</li>
        <li><strong>开始时间：</strong>${state.startTime ? state.startTime.toLocaleString() : "未记录"}</li>
        <li><strong>结束时间：</strong>${state.endTime ? state.endTime.toLocaleString() : "未记录"}</li>
      </ul>
      <p>照片记录：PPE、LOTO、恢复照片均已包含在报告中。</p>
    </body>
    </html>
  `;

  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ehs-report.html';
  a.click();
  URL.revokeObjectURL(url);

  // 同时在页面上显示
  const panel = document.getElementById("report-log");
  panel.innerHTML = `
    <p>作业全流程台账已生成并下载：</p>
    <ul>
      <li>设备：${state.selectedDevice ? state.selectedDevice.id : "未选择"}</li>
      <li>作业人员：${state.signer || "未签名"}</li>
      <li>监护人：${state.watcher || "未签名"}</li>
      <li>PPE 图片：${state.ppePhotos.length ? state.ppePhotos.map((photo) => photo.file.name).join("，") : "未上传"}</li>
      <li>LOTO 步骤：${state.needsLoto ? `已完成 ${Object.values(state.lotoStepsChecked).filter(Boolean).length}/${Object.keys(state.lotoStepsChecked).length} 步` : "不需要 LOTO"}</li>
      <li>LOTO 图片：${state.lotoPhotos.length ? state.lotoPhotos.map((photo) => photo.file.name).join("，") : "未上传"}</li>
      <li>主管审核：${state.supervisorDecision || "未审核"}${state.supervisorSignature ? `（主管签名：${state.supervisorSignature}）` : ""}</li>
      <li>开始时间：${state.startTime ? state.startTime.toLocaleString() : "未记录"}</li>
      <li>结束时间：${state.endTime ? state.endTime.toLocaleString() : "未记录"}</li>
    </ul>
    <p>照片记录：PPE、LOTO、恢复照片均可上传查看。</p>
  `;
}

function renderCharts() {
  const issueChart = document.getElementById("issue-chart");
  const trainingChart = document.getElementById("training-chart");
  issueChart.innerHTML = renderStatusChart(issueStatus);
  trainingChart.innerHTML = renderStatusChart(trainingStatus);
}

function renderStatusChart(status) {
  return `
    <div class="bar-legend">
      ${Object.entries(status)
        .map(
          ([key, value]) =>
            `<div class="bar-item">
              <div class="bar-label">${key === "complete" ? "已完成数量" : key === "pending" ? "未完成数量" : "逾期数量"}</div>
              <div class="bar-graph"><div class="bar-fill ${key}" style="width: ${Math.min(value * 4, 100)}%"></div></div>
              <div>${value} 项</div>
            </div>`
        )
        .join("")}
    </div>
  `;
}

render();
