import React from 'react'
import HomeIcon from '@mui/icons-material/Home';
import MailIcon from '@mui/icons-material/Mail';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PersonaddIcon from '@mui/icons-material/PersonAdd';
import Addcardicon from '@mui/icons-material/AddCard';
import BackupIcon from '@mui/icons-material/Backup';
import SettingIcon from '@mui/icons-material/Settings';
export const Sidebardata=[
    {
        title:"ホーム",
        icon:<HomeIcon/>,
        link:"/home"
    },
    {
        title:"メール",
        icon:<MailIcon/>,
        link:"/mail"
    },
    {
        title:"アナリティクス",
        icon:<AssessmentIcon/>,
        link:"/analytics"
    },
    {
        title:"友達追加",
        icon:<PersonaddIcon/>,
        link:"/personadd"
    },
    {
        title:"お支払設定",
        icon:<Addcardicon/>,
        link:"/addcard"
    },
    {
        title:"アップロード",
        icon:<BackupIcon/>,
        link:"/backup"
    },
    {
        title:"詳細設定",
        icon:<SettingIcon/>,
        link:"/setting"
    }

]
    
