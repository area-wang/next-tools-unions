import { Guide, Posture, Profile } from "../guide";
import { Pacing } from "../pacing";

export const metadata = { title: "迷走神经训练 · 轻哼放松" };

export default function Vagus() {
  return <Guide path="/vagus" intro="用轻柔的哼鸣陪伴呼气，留意嘴唇周围的轻微振动。"
    steps={[
      [<Posture key="sit"/>, "放松下颌", "坐稳，肩膀下沉，牙齿自然分开。保持颈部舒适，不要按压颈部。"],
      [<Profile key="in" action="in"/>, "自然吸气", "用鼻子轻轻吸气，吸到舒服即可。不要屏息或用力深吸。"],
      [<Profile key="hum" action="hum"/>, "随呼气轻哼", "双唇轻合，用舒适的音高小声哼「嗯」。气息不足就停下，自然换气。鼻塞时可跳过哼鸣。"],
    ]}
    note="这是日常放松练习。轻哼对迷走神经功能的改善尚缺乏充分证据，不能用于诊断或治疗，也不替代医疗设备刺激。">
    <Pacing hum/>
  </Guide>;
}
