const db = require('../db/index')
const fs = require('fs')

exports.uploadSwiper = (req, res) => {
    let oldName = req.files[0].filename
    let newName = Buffer.from(req.files[0].originalname, 'latin1').toString('utf8')
    fs.renameSync('./public/upload/' + oldName, './public/upload/' + newName)
    const sql = 'update setting set set_value = ? where set_name = ?'
    db.query(sql, [`http://127.0.0.1:3007/upload/${newName}`, req.body.name], (err, result) => {
        if (err) return res.cc(err)
        res.send({
            status: 0,
            message: '上传轮播图成功'
        })
    })
    //res.send(req.body)
}

// 获取所有轮播图
exports.getAllSwiper = (req, res) => {
    const sql = "select set_value from setting where set_name like 'swiper%' "
    db.query(sql, (err, result) => {
        if (err) return res.cc(err)
        if (result) {
            // 创建了一个数组
            let array = []
            // 把set_value 放进数组
            result.forEach((e) => {
                array.push(e.set_value)
            })
            res.send(array)
        } else {
            res.send({
                status: 1,
                message: '请添加轮播图'
            })
        }
    })

}

// 获取公司名称 
exports.getCompanyName = (req, res) => {
    const sql = 'select * from setting where set_name = "公司名称"'
    db.query(sql, (err, result) => {
        if (err) return res.cc(err)
        if (result[0].set_value) {
            res.send(result[0].set_value)
        } else {
            res.send({
                status: 1,
                message: '请设置公司名称'
            })
        }

    })
}

// 修改公司名字 参数 set_value
exports.changeCompanyName = (req, res) => {
    const {
        set_value
    } = req.body
    const sql = 'update setting set set_value = ? where set_name = "公司名称"'
    db.query(sql, set_value, (err, result) => {
        if (err) return res.cc(err)
        res.send({
            status: 0,
            message: '修改公司成功'
        })
    })
}

// 编辑公司介绍的接口 参数 set_text set_name
exports.changeCompanyIntroduce = (req, res) => {
    const {
        set_text,
        set_name
    } = req.body
    const sql = 'update setting set set_text = ? where set_name = ? '
    db.query(sql, [set_text, set_name], (err, result) => {
        if (err) return res.cc(err)
        res.send({
            status: 0,
            message: '修改公司介绍成功'
        })
    })
}

// 获取公司介绍 参数 set_name
exports.getCompanyIntroduce = (req, res) => {
    const {
        set_name
    } = req.body
    const sql = 'select * from setting where set_name = ?'
    db.query(sql, set_name, (err, result) => {
        if (err) return res.cc(err)
        res.send(result[0].set_text)
    })
}

exports.getAllCompanyIntroduce = (req, res) => {
    const sql = 'select * from setting where set_name like "公司%"'
    db.query(sql, (err, result) => {
        if (err) return res.cc(err);
        res.send(result)
    })
}

// -----其他设置
// 部门设置 数组
exports.setDepartment = (req, res) => {
    const sql = 'update setting set set_value = ? where set_name = "部门设置" '
    db.query(sql, req.body.set_value, (err, result) => {
        if (err) return res.cc(err)
        res.send({
            status: 0,
            message: '部门设置成功'
        })
    })
}

// 获取部门
exports.getDepartment = (req, res) => {
    const sql = 'select set_value from setting where set_name = "部门设置"'
    db.query(sql, (err, result) => {
        if (err) return res.cc(err)
        if (result[0].set_value) {
            res.send(result[0].set_value)
        } else {
            res.send({
                status: 1,
                message: '请设置公司部门'
            })
        }
    })
}

exports.setProduct = (req, res) => {
	const sql = 'update setting set set_value = ? where set_name = "产品设置" '
	db.query(sql,req.body.set_value, (err, result) => {
		if (err) return res.cc(err)
		res.send({
			status: 0,
			message: '产品设置成功'
		})
	})
}

exports.getProduct = (req, res) => {
	const sql = 'select set_value from setting where set_name = "产品设置"'
	db.query(sql, (err, result) => {
		if (err) return res.cc(err)
		
		if(result[0].set_value){
			res.send(result[0].set_value)
		}else{
			res.send({
				status:1,
				message:'请设置产品种类'
			})
		}
	})
}