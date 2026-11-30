import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'森林餐桌｜一起好好吃飯',description:'三位朋友的森林餐桌。記錄飲食、比較營養，讓每一餐都有小小成就。',icons:{icon:'/favicon.svg'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="zh-Hant"><body>{children}</body></html>}
