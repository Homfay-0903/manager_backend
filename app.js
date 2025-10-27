const express = require('express')
const port = 3007
const app = express()

app.use((req, res, next) => {
	res.cc = (err, status = 1) => {
		res.send({
			status,
			message: err instanceof Error ? err.message : err,
		})
	}
	next()
})

const bodyParser = require('body-parser')
const cors = require('cors')
app.use(cors())

const multer = require('multer')

const upload = multer({
	dest: './public/upload'
})
app.use(upload.any())
app.use(express.static('./public'))

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded())

// parse application/json
app.use(bodyParser.json())

const jwtconfig = require('./jwt_config/index')
//const {
//	expressjwt: jwt
//} = require('express-jwt')
//app.use(jwt({
//	secret: jwtconfig.jwtSecretKey,
//	algorithms: ['HS256']
//}).unless({
//	path: [/^\/api\//, /^\/user\//, /^\/set\//, /^\/product\//,  /^\/message\//, /^\/file\//, 
//		/^\/login_log\//, /^\/operation_log\//, /^\/overview\//, /^\/depmsg\//
//	]
//}))

const loginRouter = require('./router/login')
app.use('/api', loginRouter)

const userRouter = require('./router/userinfo')
app.use('/user', userRouter)

const setRouter = require('./router/setting')
app.use('/set', setRouter)

const productRouter = require('./router/product')
app.use('/product', productRouter)

const messageRouter = require('./router/message')
app.use('/message', messageRouter)

const fileRouter = require('./router/file')
app.use('/file', fileRouter)

const loginLogRouter = require('./router/login_log.js')
app.use('/login_log', loginLogRouter)

const operationLogRouter = require('./router/operation_log.js')
app.use('/operation_log', operationLogRouter)

const overviewRouter = require('./router/overview.js')
app.use('/overview', overviewRouter)

const depMsgRouter = require('./router/department_msg.js')
app.use('/depmsg', depMsgRouter)

const Joi = require('joi')
app.use((err, req, res, next) => {
	if (err.name === 'UnauthorizedError') {
		return res.status(401).send({
			status: 1,
			message: '身份认证失败'
		})
	}
	if (err instanceof Joi.ValidationError) {
		return res.send({
			status: 1,
			message: '输入的数据不符合验证规则'
		})
	}
	return res.cc(err)
})

app.listen(port, () => {
	console.log('Server running at http://127.0.0.1:3007/')
})