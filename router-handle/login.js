const db = require('../db/index')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const jwtconfig = require('../jwt_config/index')


exports.register = (req, res) => {
   const reginfo = req.body
   if(!reginfo.account || !reginfo.password) {
    return res.send({
        status: 1,
        message: 'account or password is not null'
    })
   }

   const sql = 'select * from users where account = ?'
   db.query(sql, reginfo.account, (err,results) => {
    // 添加错误检查
    if (err) {
        return res.send({
            status: 1,
            message: '数据库查询错误: ' + err.message
        })
    }
    
    if(results.length > 0) {
        return res.send({
            status: 1,
            message: 'account is extends'
        })
    }

    reginfo.password = bcrypt.hashSync(reginfo.password, 10)
    const sql1 = 'insert into users set ?'
    const identity = '用户'
    const create_time = new Date()
    db.query(sql1, {
        account: reginfo.account,
        password: reginfo.password,
        identity,
        create_time,
        status: 0,
    }, (err, results) => {
        // 添加错误检查
        if (err) {
            return res.send({
                status: 1,
                message: '数据库插入错误: ' + err.message
            })
        }
        
        if (results.affectedRows !== 1) {
            return res.send({
                status: 1,
                message: '注册账号失败'
            })
        }
        res.send({
                status: 0,
                message: '注册账号成功'
            })
    })
   })
}

exports.login = (req, res) => {
   const loginfo = req.body
   const sql = 'select * from users where account = ?'
   db.query(sql, loginfo.account, (err, results) => {
        if (err) return res.cc(err)
        if (results.length !== 1) return res.cc('登录失败')

        const compareResult = bcrypt.compareSync(loginfo.password, results[0].password)
        if (!compareResult) {
            return res.cc('登录失败')
        }
        if (results[0].status == 1) {
            return res.cc('账号被冻结')
        }

        const user = {
            ...results[0],
            password: '',
            imageUrl: '',
            create_time: '',
            update_time: '',
        }

        const tokenStr = jwt.sign(user, jwtconfig.jwtSecretKey, {
            expiresIn: '7h'
        })
        res.send({
            results: results[0],
            status: 0,
            message: '登录成功',
            token: 'Bearer ' + tokenStr,
        })
   })
}


// 超级管理员路由
const superAdminRouter = [{
    name: 'home',
    path: '/home',
    meta: {title: '首页'},
    component: 'home/index'
},
    {
        name: 'set',
        path: '/set',
        meta: {title: '设置'},
        component: 'set/index'
    },
    {
        name: 'overview',
        path: '/overview',
        meta: {title: '系统概览'},
        component: 'overview/index'
    },
    {
        name: 'product_manage',
        path: '/product_manage',
        meta: {title: '产品管理员'},
        component: 'user_manage/product_manage/index'
    },
    {
        name: 'message_manage',
        path: '/message_manage',
        meta: {title: '消息管理员'},
        component: 'user_manage/message_manage/index'
    },
    {
        name: 'user_list',
        path: '/user_list',
        meta: {title: '用户列表'},
        component: 'user_manage/user_list/index'
    },
    {
        name: 'users_manage',
        path: '/users_manage',
        meta: {title: '用户管理'},
        component: 'user_manage/users_manage/index'
    },
    {
        name: 'product_manage_list',
        path: '/product_manage_list',
        meta: {title: '产品管理'},
        component: 'product/product_manage_list/index'
    },
    {
        name: 'OutproductManagelist',
        path: '/OutproductManagelist',
        meta: {title: '出库管理'},
        component: 'product/OutproductManage/index'
    },
    {
        name: 'message_list',
        path: '/message_list',
        meta: {title: '消息管理'},
        component: 'message/message_list/index'
    },
    {
        name: 'recycle',
        path: '/recycle',
        meta: {title: '回收站'},
        component: 'message/recycle/index'
    },
    {
        name: 'file',
        path: '/file',
        meta: {title: '文件管理'},
        component: 'file/index'
    },
    {
        name: 'operation_log',
        path: '/operation_log',
        meta: {title: '操作日志'},
        component: 'operation_log/index'
    },
    {
        name: 'login_log',
        path: '/login_log',
        meta: {title: '登录日志'},
        component: 'login_log/index'
    },
]

// 用户管理员路由
const userAdminRouter = [
    {
        name: 'home',
        path: '/home',
        meta: {title: '首页'},
        component: 'home/index',
    },
    {
        name: 'set',
        path: '/set',
        meta: {title: '设置'},
        component: 'set/index',
    },
    {
        name: 'user_list',
        path: '/user_list',
        meta: {title: '用户列表'},
        component: 'user_manage/user_list/index',
    },
    {
        name: 'users_manage',
        path: '/users_manage',
        meta: {title: '用户管理'},
        component: 'user_manage/users_manage/index',
    },
    {
        name: 'file',
        path: '/file',
        meta: {title: '文件管理'},
        component: 'file/index',
    }
]
// 产品管理员路由
const productAdminRouter = [
    {
        name: 'home',
        path: '/home',
        meta: {title: '首页'},
        component: 'home/index',
    },
    {
        name: 'set',
        path: '/set',
        meta: {title: '设置'},
        component: 'set/index',
    },
    {
        name: 'Product_Management',
        path: '/Product_Management',
        meta: {title: '产品管理'},
        component: 'product/Product_Management/index',
    },
    {
        name: 'OutproductManagelist',
        path: '/OutproductManagelist',
        meta: {title: '出库管理'},
        component: 'product/OutproductManagelist/index',
    },
    {
        name: 'file',
        path: '/file',
        meta: {title: '文件管理'},
        component: 'file/index'
    },

]
// 消息管理员路由
const messageAdminRouter = [
    {
        name: 'home',
        path: '/home',
        meta: {title: '首页'},
        component: 'home/index',
    },
    {
        name: 'set',
        path: '/set',
        meta: {title: '设置'},
        component: 'set/index',
    },
    {
        name: 'message_list',
        path: '/message_list',
        meta: {title: '消息管理'},
        component: 'message/message_list/index'
    },
    {
        name: 'recycle',
        path: '/recycle',
        meta: {title: '回收站'},
        component: 'message/recycle/index'
    },
    {
        name: 'file',
        path: '/file',
        meta: {title: '文件管理'},
        component: 'file/index'
    },
]
// 普通用户路由
const userRouter = [
    {
        name: 'home',
        path: '/home',
        meta: {title: '首页'},
        component: 'home/index'
    },
    {
        name: 'set',
        path: '/set',
        meta: {title: '设置'},
        component: 'set/index'
    },
    {
        name: 'Product_Management',
        path: '/Product_Management',
        meta: {title: '产品管理'},
        component: 'product/Product_Management/index'
    },
    {
        name: 'out_product_manage_list',
        path: '/out_product_manage_list',
        meta: {title: '出库管理'},
        component: 'product/out_product_manage/index'
    },
    {
        name: 'file',
        path: '/file',
        meta: {title: '文件管理'},
        component: 'file/index'
    },
]

// 返回用户的路由列表，参数ID
exports.returnMenuList = (req,res) =>{
    const sql = 'select identity from users where id = ?'
    db.query(sql,req.body.id,(err,result)=>{
        if (err) return res.cc(err)
        let menu = []
        if(result[0].identity=='超级管理员'){
            menu = superAdminRouter
        }
        if(result[0].identity=='用户管理员'){
            menu = userAdminRouter
        }
        if(result[0].identity=='产品管理员'){
            menu = productAdminRouter
        }
        if(result[0].identity=='消息管理员'){
            menu = messageAdminRouter
        }
        if(result[0].identity=='用户'){
            menu = userRouter
        }
        res.send(menu)
    })
}