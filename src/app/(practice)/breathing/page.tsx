import { Guide, Posture, Profile } from "../guide";
import { Pacing } from "../pacing";

export const metadata = { title: "呼吸训练" };

export default function Breathing() {
  return <Guide path="/breathing" intro="跟着花瓣开合，让呼气比吸气稍长。"
    steps={[
      [<Posture key="sit"/>, "找个舒服的坐姿", "双脚踩地，肩膀放松。先自然呼吸几次，选一个不费力的节奏。"],
      [<Profile key="in" action="in"/>, "轻柔吸气", "花瓣舒展时，用鼻子轻轻吸气。可以把手放在腹部，感受腹部自然起伏。"],
      [<Profile key="out" action="out"/>, "慢慢呼气", "花瓣收拢时，让气息从口中轻轻流出。无需屏息，呼气结束就自然吸气。"],
    ]}
    note="计时仅供参考，不必跟满秒数。请在安全、静止的环境中练习。若有心肺疾病或正在接受呼吸治疗，请先咨询医生。">
    <Pacing/>
  </Guide>;
}
