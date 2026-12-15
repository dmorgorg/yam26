<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';

	let title = '2024 Spain and Portugal II';
	let imageModal = $state();

	import sp200 from '#lib/images/2024SpainAndPortugal/06/2024-06-02-115131.jpg?enhanced';
	import sp201 from '#lib/images/2024SpainAndPortugal/06/2024-06-02-204113.jpg?enhanced';
	import sp202 from '#lib/images/2024SpainAndPortugal/06/2024-06-02-204333.jpg?enhanced';
	import sp203 from '#lib/images/2024SpainAndPortugal/06/2024-06-02-204710.jpg?enhanced';
	import sp204 from '#lib/images/2024SpainAndPortugal/06/2024-06-02-204723.jpg?enhanced';
	import sp205 from '#lib/images/2024SpainAndPortugal/06/2024-06-03-111457.jpg?enhanced';
	import sp206 from '#lib/images/2024SpainAndPortugal/06/2024-06-03-111519.jpg?enhanced';
	import sp207 from '#lib/images/2024SpainAndPortugal/06/2024-06-03-115539.jpg?enhanced';
	import sp208 from '#lib/images/2024SpainAndPortugal/06/2024-06-03-195651.jpg?enhanced';
	import sp209 from '#lib/images/2024SpainAndPortugal/06/2024-06-03-200843.jpg?enhanced';
	import sp210 from '#lib/images/2024SpainAndPortugal/06/2024-06-03-201151.jpg?enhanced';
	import sp211 from '#lib/images/2024SpainAndPortugal/06/2024-06-03-202857.jpg?enhanced';
	import sp212 from '#lib/images/2024SpainAndPortugal/06/2024-06-04-125549.jpg?enhanced';
	import sp213 from '#lib/images/2024SpainAndPortugal/06/2024-06-04-182301.jpg?enhanced';
	import sp214 from '#lib/images/2024SpainAndPortugal/06/2024-06-04-182453.jpg?enhanced';
	import sp215 from '#lib/images/2024SpainAndPortugal/06/2024-06-04-183149.jpg?enhanced';
	import sp216 from '#lib/images/2024SpainAndPortugal/06/2024-06-04-183808.jpg?enhanced';
	import sp217 from '#lib/images/2024SpainAndPortugal/06/2024-06-04-183925.jpg?enhanced';
	import sp218 from '#lib/images/2024SpainAndPortugal/06/2024-06-04-184650.jpg?enhanced';
	import sp219 from '#lib/images/2024SpainAndPortugal/06/2024-06-04-190320.jpg?enhanced';
	import sp220 from '#lib/images/2024SpainAndPortugal/06/2024-06-05-111526.jpg?enhanced';
	import sp221 from '#lib/images/2024SpainAndPortugal/06/2024-06-05-111654.jpg?enhanced';
	import sp222 from '#lib/images/2024SpainAndPortugal/06/2024-06-05-113530.jpg?enhanced';
	import sp223 from '#lib/images/2024SpainAndPortugal/06/2024-06-05-114147.jpg?enhanced';
	import sp224 from '#lib/images/2024SpainAndPortugal/06/2024-06-05-151027.jpg?enhanced';
	import sp225 from '#lib/images/2024SpainAndPortugal/06/2024-06-05-160051.jpg?enhanced';
	import sp226 from '#lib/images/2024SpainAndPortugal/06/2024-06-06-105012.jpg?enhanced';
	import sp227 from '#lib/images/2024SpainAndPortugal/06/2024-06-06-132909.jpg?enhanced';
	import sp228 from '#lib/images/2024SpainAndPortugal/06/2024-06-06-142348.jpg?enhanced';
	import sp229 from '#lib/images/2024SpainAndPortugal/06/2024-06-06-142357.jpg?enhanced';
	import sp230 from '#lib/images/2024SpainAndPortugal/06/2024-06-06-161408.jpg?enhanced';
	import sp231 from '#lib/images/2024SpainAndPortugal/06/2024-06-07-125834.jpg?enhanced';
	import sp232 from '#lib/images/2024SpainAndPortugal/06/2024-06-07-133118.jpg?enhanced';
	import sp233 from '#lib/images/2024SpainAndPortugal/06/2024-06-07-133543.jpg?enhanced';
	import sp234 from '#lib/images/2024SpainAndPortugal/06/2024-06-08-103821.jpg?enhanced';
	import sp235 from '#lib/images/2024SpainAndPortugal/06/2024-06-08-120827.jpg?enhanced';
	import sp236 from '#lib/images/2024SpainAndPortugal/06/2024-06-08-122155.jpg?enhanced';
	import sp237 from '#lib/images/2024SpainAndPortugal/06/2024-06-08-141111.jpg?enhanced';
	import sp238 from '#lib/images/2024SpainAndPortugal/06/2024-06-08-143542.jpg?enhanced';
	import sp239 from '#lib/images/2024SpainAndPortugal/06/2024-06-09-113054.jpg?enhanced';
	import sp240 from '#lib/images/2024SpainAndPortugal/06/2024-06-09-130402.jpg?enhanced';
	import sp241 from '#lib/images/2024SpainAndPortugal/06/2024-06-09-130736.jpg?enhanced';
	import sp242 from '#lib/images/2024SpainAndPortugal/06/2024-06-09-131401.jpg?enhanced';
	import sp243 from '#lib/images/2024SpainAndPortugal/06/2024-06-09-132814.jpg?enhanced';
	import sp244 from '#lib/images/2024SpainAndPortugal/06/2024-06-09-151433.jpg?enhanced';
	import sp245 from '#lib/images/2024SpainAndPortugal/06/2024-06-10-124800.jpg?enhanced';
	import sp246 from '#lib/images/2024SpainAndPortugal/06/2024-06-10-134340.jpg?enhanced';
	import sp247 from '#lib/images/2024SpainAndPortugal/06/2024-06-10-142432.jpg?enhanced';
	import sp248 from '#lib/images/2024SpainAndPortugal/06/2024-06-10-142439.jpg?enhanced';
	import sp249 from '#lib/images/2024SpainAndPortugal/06/2024-06-10-142447.jpg?enhanced';
	import sp250 from '#lib/images/2024SpainAndPortugal/06/2024-06-10-163559.jpg?enhanced';
	import sp251 from '#lib/images/2024SpainAndPortugal/06/2024-06-10-163708.jpg?enhanced';
	import sp252 from '#lib/images/2024SpainAndPortugal/06/2024-06-10-165706.jpg?enhanced';
	import sp253 from '#lib/images/2024SpainAndPortugal/06/2024-06-12-130057.jpg?enhanced';
	import sp254 from '#lib/images/2024SpainAndPortugal/06/2024-06-12-130529.jpg?enhanced';
	import sp255 from '#lib/images/2024SpainAndPortugal/06/2024-06-12-160053.jpg?enhanced';
	import sp256 from '#lib/images/2024SpainAndPortugal/06/2024-06-13-111639.jpg?enhanced';
	import sp257 from '#lib/images/2024SpainAndPortugal/06/2024-06-13-143011.jpg?enhanced';
	import sp258 from '#lib/images/2024SpainAndPortugal/06/2024-06-13-144644.jpg?enhanced';
	import sp259 from '#lib/images/2024SpainAndPortugal/06/2024-06-13-145228.jpg?enhanced';
	import sp260 from '#lib/images/2024SpainAndPortugal/06/2024-06-14-115901.jpg?enhanced';
	import sp261 from '#lib/images/2024SpainAndPortugal/06/2024-06-14-115907.jpg?enhanced';
	import sp262 from '#lib/images/2024SpainAndPortugal/06/2024-06-14-125325.jpg?enhanced';
	import sp263 from '#lib/images/2024SpainAndPortugal/06/2024-06-14-171831.jpg?enhanced';
	import sp264 from '#lib/images/2024SpainAndPortugal/06/2024-06-14-172047.jpg?enhanced';
	import sp265 from '#lib/images/2024SpainAndPortugal/06/2024-06-15-121813.jpg?enhanced';
	import sp266 from '#lib/images/2024SpainAndPortugal/06/2024-06-15-125451.jpg?enhanced';
	import sp267 from '#lib/images/2024SpainAndPortugal/06/2024-06-15-125506.jpg?enhanced';
	import sp268 from '#lib/images/2024SpainAndPortugal/06/2024-06-15-161737.jpg?enhanced';
	import sp269 from '#lib/images/2024SpainAndPortugal/06/2024-06-16-114055.jpg?enhanced';
	import sp270 from '#lib/images/2024SpainAndPortugal/06/2024-06-16-130807.jpg?enhanced';
	import sp271 from '#lib/images/2024SpainAndPortugal/06/2024-06-17-113253.jpg?enhanced';
	import sp272 from '#lib/images/2024SpainAndPortugal/06/2024-06-17-140415.jpg?enhanced';
	import sp273 from '#lib/images/2024SpainAndPortugal/06/2024-06-17-141542.jpg?enhanced';
	import sp274 from '#lib/images/2024SpainAndPortugal/06/2024-06-17-141615.jpg?enhanced';
	import sp275 from '#lib/images/2024SpainAndPortugal/06/2024-06-17-154403.jpg?enhanced';
	import sp276 from '#lib/images/2024SpainAndPortugal/06/2024-06-17-155407.jpg?enhanced';
	import sp277 from '#lib/images/2024SpainAndPortugal/06/2024-06-17-172953.jpg?enhanced';
	import sp278 from '#lib/images/2024SpainAndPortugal/06/2024-06-17-174518.jpg?enhanced';
	import sp279 from '#lib/images/2024SpainAndPortugal/06/2024-06-18-121323.jpg?enhanced';
	import sp280 from '#lib/images/2024SpainAndPortugal/06/2024-06-18-154457.jpg?enhanced';
	import sp281 from '#lib/images/2024SpainAndPortugal/06/2024-06-18-171426.jpg?enhanced';
	import sp282 from '#lib/images/2024SpainAndPortugal/06/2024-06-18-174532.jpg?enhanced';
	import sp283 from '#lib/images/2024SpainAndPortugal/06/2024-06-18-184038.jpg?enhanced';
	import sp284 from '#lib/images/2024SpainAndPortugal/06/2024-06-19-115626.jpg?enhanced';
	import sp285 from '#lib/images/2024SpainAndPortugal/06/2024-06-19-121521.jpg?enhanced';
	import sp286 from '#lib/images/2024SpainAndPortugal/06/2024-06-19-132828.jpg?enhanced';
	import sp287 from '#lib/images/2024SpainAndPortugal/06/2024-06-19-142002.jpg?enhanced';
	import sp288 from '#lib/images/2024SpainAndPortugal/06/2024-06-19-150332.jpg?enhanced';
	import sp289 from '#lib/images/2024SpainAndPortugal/06/2024-06-19-182559.jpg?enhanced';
	import sp290 from '#lib/images/2024SpainAndPortugal/06/2024-06-20-130607.jpg?enhanced';
	import sp291 from '#lib/images/2024SpainAndPortugal/06/2024-06-20-160530.jpg?enhanced';
	import sp292 from '#lib/images/2024SpainAndPortugal/06/2024-06-20-162007.jpg?enhanced';
	import sp293 from '#lib/images/2024SpainAndPortugal/06/2024-06-21-105211.jpg?enhanced';
	import sp294 from '#lib/images/2024SpainAndPortugal/06/2024-06-21-131807.jpg?enhanced';
	import sp295 from '#lib/images/2024SpainAndPortugal/06/2024-06-21-140245.jpg?enhanced';
	import sp296 from '#lib/images/2024SpainAndPortugal/06/2024-06-21-154342.jpg?enhanced';
	import sp297 from '#lib/images/2024SpainAndPortugal/06/2024-06-22-125120.jpg?enhanced';
	import sp298 from '#lib/images/2024SpainAndPortugal/06/2024-06-23-143719.jpg?enhanced';
	import sp299 from '#lib/images/2024SpainAndPortugal/06/2024-06-23-151723.jpg?enhanced';
	import sp300 from '#lib/images/2024SpainAndPortugal/06/2024-06-25-110120.jpg?enhanced';
	import sp301 from '#lib/images/2024SpainAndPortugal/06/2024-06-25-175520.jpg?enhanced';
	import sp302 from '#lib/images/2024SpainAndPortugal/06/2024-06-26-112022.jpg?enhanced';
	import sp303 from '#lib/images/2024SpainAndPortugal/06/2024-06-26-112534.jpg?enhanced';
	import sp304 from '#lib/images/2024SpainAndPortugal/06/2024-06-26-142428.jpg?enhanced';
	import sp305 from '#lib/images/2024SpainAndPortugal/06/2024-06-26-143841.jpg?enhanced';
	import sp306 from '#lib/images/2024SpainAndPortugal/06/2024-06-26-180752.jpg?enhanced';
	import sp307 from '#lib/images/2024SpainAndPortugal/06/2024-06-27-143247.jpg?enhanced';
	import sp308 from '#lib/images/2024SpainAndPortugal/06/2024-06-28-102906.jpg?enhanced';
	import sp309 from '#lib/images/2024SpainAndPortugal/06/2024-06-28-115300.jpg?enhanced';
	import sp310 from '#lib/images/2024SpainAndPortugal/06/2024-06-28-144634.jpg?enhanced';
	import sp311 from '#lib/images/2024SpainAndPortugal/06/2024-06-29-120818.jpg?enhanced';
	import sp312 from '#lib/images/2024SpainAndPortugal/06/2024-06-29-125415.jpg?enhanced';
	import sp313 from '#lib/images/2024SpainAndPortugal/06/2024-06-29-125527.jpg?enhanced';
	import sp314 from '#lib/images/2024SpainAndPortugal/06/2024-06-29-131652.jpg?enhanced';
	import sp315 from '#lib/images/2024SpainAndPortugal/06/2024-06-29-142658.jpg?enhanced';
	import sp316 from '#lib/images/2024SpainAndPortugal/06/2024-06-29-174400.jpg?enhanced';
	import sp317 from '#lib/images/2024SpainAndPortugal/06/2024-06-30-130700.jpg?enhanced';
	import sp318 from '#lib/images/2024SpainAndPortugal/06/2024-06-30-134209.jpg?enhanced';
	import sp319 from '#lib/images/2024SpainAndPortugal/06/2024-06-30-150150.jpg?enhanced';
	import sp320 from '#lib/images/2024SpainAndPortugal/06/2024-06-30-150831.jpg?enhanced';
	import sp321 from '#lib/images/2024SpainAndPortugal/06/2024-06-30-151650.jpg?enhanced';
	import sp322 from '#lib/images/2024SpainAndPortugal/07/2024-07-01-130651.jpg?enhanced';
	import sp323 from '#lib/images/2024SpainAndPortugal/07/2024-07-01-133346.jpg?enhanced';
	import sp324 from '#lib/images/2024SpainAndPortugal/07/2024-07-01-144607.jpg?enhanced';
	import sp325 from '#lib/images/2024SpainAndPortugal/07/2024-07-02-121554.jpg?enhanced';
	import sp326 from '#lib/images/2024SpainAndPortugal/07/2024-07-02-144743.jpg?enhanced';
	import sp327 from '#lib/images/2024SpainAndPortugal/07/2024-07-04-113005.jpg?enhanced';

	export const imagesArray = [
		{
			image: sp200,
			caption: '',
			filename: '2024-06-02-115131.jpg'
		},
		{
			image: sp201,
			caption: '',
			filename: '2024-06-02-204113.jpg'
		},
		{
			image: sp202,
			caption: '',
			filename: '2024-06-02-204333.jpg'
		},
		{
			image: sp203,
			caption: '',
			filename: '2024-06-02-204710.jpg'
		},
		{
			image: sp204,
			caption: '',
			filename: '2024-06-02-204723.jpg'
		},
		{
			image: sp205,
			caption: '',
			filename: '2024-06-03-111457.jpg'
		},
		{
			image: sp206,
			caption: '',
			filename: '2024-06-03-111519.jpg'
		},
		{
			image: sp207,
			caption: '',
			filename: '2024-06-03-115539.jpg'
		},
		{
			image: sp208,
			caption: '',
			filename: '2024-06-03-195651.jpg'
		},
		{
			image: sp209,
			caption: '',
			filename: '2024-06-03-200843.jpg'
		},
		{
			image: sp210,
			caption: '',
			filename: '2024-06-03-201151.jpg'
		},
		{
			image: sp211,
			caption: '',
			filename: '2024-06-03-202857.jpg'
		},
		{
			image: sp212,
			caption: '',
			filename: '2024-06-04-125549.jpg'
		},
		{
			image: sp213,
			caption: '',
			filename: '2024-06-04-182301.jpg'
		},
		{
			image: sp214,
			caption: '',
			filename: '2024-06-04-182453.jpg'
		},
		{
			image: sp215,
			caption: '',
			filename: '2024-06-04-183149.jpg'
		},
		{
			image: sp216,
			caption: '',
			filename: '2024-06-04-183808.jpg'
		},
		{
			image: sp217,
			caption: '',
			filename: '2024-06-04-183925.jpg'
		},
		{
			image: sp218,
			caption: '',
			filename: '2024-06-04-184650.jpg'
		},
		{
			image: sp219,
			caption: '',
			filename: '2024-06-04-190320.jpg'
		},
		{
			image: sp220,
			caption: '',
			filename: '2024-06-05-111526.jpg'
		},
		{
			image: sp221,
			caption: '',
			filename: '2024-06-05-111654.jpg'
		},
		{
			image: sp222,
			caption: '',
			filename: '2024-06-05-113530.jpg'
		},
		{
			image: sp223,
			caption: '',
			filename: '2024-06-05-114147.jpg'
		},
		{
			image: sp224,
			caption: '',
			filename: '2024-06-05-151027.jpg'
		},
		{
			image: sp225,
			caption: '',
			filename: '2024-06-05-160051.jpg'
		},
		{
			image: sp226,
			caption: '',
			filename: '2024-06-06-105012.jpg'
		},
		{
			image: sp227,
			caption: '',
			filename: '2024-06-06-132909.jpg'
		},
		{
			image: sp228,
			caption: '',
			filename: '2024-06-06-142348.jpg'
		},
		{
			image: sp229,
			caption: '',
			filename: '2024-06-06-142357.jpg'
		},
		{
			image: sp230,
			caption: '',
			filename: '2024-06-06-161408.jpg'
		},
		{
			image: sp231,
			caption: '',
			filename: '2024-06-07-125834.jpg'
		},
		{
			image: sp232,
			caption: '',
			filename: '2024-06-07-133118.jpg'
		},
		{
			image: sp233,
			caption: '',
			filename: '2024-06-07-133543.jpg'
		},
		{
			image: sp234,
			caption: '',
			filename: '2024-06-08-103821.jpg'
		},
		{
			image: sp235,
			caption: '',
			filename: '2024-06-08-120827.jpg'
		},
		{
			image: sp236,
			caption: '',
			filename: '2024-06-08-122155.jpg'
		},
		{
			image: sp237,
			caption: '',
			filename: '2024-06-08-141111.jpg'
		},
		{
			image: sp238,
			caption: '',
			filename: '2024-06-08-143542.jpg'
		},
		{
			image: sp239,
			caption: '',
			filename: '2024-06-09-113054.jpg'
		},
		{
			image: sp240,
			caption: '',
			filename: '2024-06-09-130402.jpg'
		},
		{
			image: sp241,
			caption: '',
			filename: '2024-06-09-130736.jpg'
		},
		{
			image: sp242,
			caption: '',
			filename: '2024-06-09-131401.jpg'
		},
		{
			image: sp243,
			caption: '',
			filename: '2024-06-09-132814.jpg'
		},
		{
			image: sp244,
			caption: '',
			filename: '2024-06-09-151433.jpg'
		},
		{
			image: sp245,
			caption: '',
			filename: '2024-06-10-124800.jpg'
		},
		{
			image: sp246,
			caption: '',
			filename: '2024-06-10-134340.jpg'
		},
		{
			image: sp247,
			caption: '',
			filename: '2024-06-10-142432.jpg'
		},
		{
			image: sp248,
			caption: '',
			filename: '2024-06-10-142439.jpg'
		},
		{
			image: sp249,
			caption: '',
			filename: '2024-06-10-142447.jpg'
		},
		{
			image: sp250,
			caption: '',
			filename: '2024-06-10-163559.jpg'
		},
		{
			image: sp251,
			caption: '',
			filename: '2024-06-10-163708.jpg'
		},
		{
			image: sp252,
			caption: '',
			filename: '2024-06-10-165706.jpg'
		},
		{
			image: sp253,
			caption: '',
			filename: '2024-06-12-130057.jpg'
		},
		{
			image: sp254,
			caption: '',
			filename: '2024-06-12-130529.jpg'
		},
		{
			image: sp255,
			caption: '',
			filename: '2024-06-12-160053.jpg'
		},
		{
			image: sp256,
			caption: '',
			filename: '2024-06-13-111639.jpg'
		},
		{
			image: sp257,
			caption: '',
			filename: '2024-06-13-143011.jpg'
		},
		{
			image: sp258,
			caption: '',
			filename: '2024-06-13-144644.jpg'
		},
		{
			image: sp259,
			caption: '',
			filename: '2024-06-13-145228.jpg'
		},
		{
			image: sp260,
			caption: '',
			filename: '2024-06-14-115901.jpg'
		},
		{
			image: sp261,
			caption: '',
			filename: '2024-06-14-115907.jpg'
		},
		{
			image: sp262,
			caption: '',
			filename: '2024-06-14-125325.jpg'
		},
		{
			image: sp263,
			caption: '',
			filename: '2024-06-14-171831.jpg'
		},
		{
			image: sp264,
			caption: '',
			filename: '2024-06-14-172047.jpg'
		},
		{
			image: sp265,
			caption: '',
			filename: '2024-06-15-121813.jpg'
		},
		{
			image: sp266,
			caption: '',
			filename: '2024-06-15-125451.jpg'
		},
		{
			image: sp267,
			caption: '',
			filename: '2024-06-15-125506.jpg'
		},
		{
			image: sp268,
			caption: '',
			filename: '2024-06-15-161737.jpg'
		},
		{
			image: sp269,
			caption: '',
			filename: '2024-06-16-114055.jpg'
		},
		{
			image: sp270,
			caption: '',
			filename: '2024-06-16-130807.jpg'
		},
		{
			image: sp271,
			caption: '',
			filename: '2024-06-17-113253.jpg'
		},
		{
			image: sp272,
			caption: '',
			filename: '2024-06-17-140415.jpg'
		},
		{
			image: sp273,
			caption: '',
			filename: '2024-06-17-141542.jpg'
		},
		{
			image: sp274,
			caption: '',
			filename: '2024-06-17-141615.jpg'
		},
		{
			image: sp275,
			caption: '',
			filename: '2024-06-17-154403.jpg'
		},
		{
			image: sp276,
			caption: '',
			filename: '2024-06-17-155407.jpg'
		},
		{
			image: sp277,
			caption: '',
			filename: '2024-06-17-172953.jpg'
		},
		{
			image: sp278,
			caption: '',
			filename: '2024-06-17-174518.jpg'
		},
		{
			image: sp279,
			caption: '',
			filename: '2024-06-18-121323.jpg'
		},
		{
			image: sp280,
			caption: '',
			filename: '2024-06-18-154457.jpg'
		},
		{
			image: sp281,
			caption: '',
			filename: '2024-06-18-171426.jpg'
		},
		{
			image: sp282,
			caption: '',
			filename: '2024-06-18-174532.jpg'
		},
		{
			image: sp283,
			caption: '',
			filename: '2024-06-18-184038.jpg'
		},
		{
			image: sp284,
			caption: '',
			filename: '2024-06-19-115626.jpg'
		},
		{
			image: sp285,
			caption: '',
			filename: '2024-06-19-121521.jpg'
		},
		{
			image: sp286,
			caption: '',
			filename: '2024-06-19-132828.jpg'
		},
		{
			image: sp287,
			caption: '',
			filename: '2024-06-19-142002.jpg'
		},
		{
			image: sp288,
			caption: '',
			filename: '2024-06-19-150332.jpg'
		},
		{
			image: sp289,
			caption: '',
			filename: '2024-06-19-182559.jpg'
		},
		{
			image: sp290,
			caption: '',
			filename: '2024-06-20-130607.jpg'
		},
		{
			image: sp291,
			caption: '',
			filename: '2024-06-20-160530.jpg'
		},
		{
			image: sp292,
			caption: '',
			filename: '2024-06-20-162007.jpg'
		},
		{
			image: sp293,
			caption: '',
			filename: '2024-06-21-105211.jpg'
		},
		{
			image: sp294,
			caption: '',
			filename: '2024-06-21-131807.jpg'
		},
		{
			image: sp295,
			caption: '',
			filename: '2024-06-21-140245.jpg'
		},
		{
			image: sp296,
			caption: '',
			filename: '2024-06-21-154342.jpg'
		},
		{
			image: sp297,
			caption: '',
			filename: '2024-06-22-125120.jpg'
		},
		{
			image: sp298,
			caption: '',
			filename: '2024-06-23-143719.jpg'
		},
		{
			image: sp299,
			caption: '',
			filename: '2024-06-23-151723.jpg'
		},
		{
			image: sp300,
			caption: '',
			filename: '2024-06-25-110120.jpg'
		},
		{
			image: sp301,
			caption: '',
			filename: '2024-06-25-175520.jpg'
		},
		{
			image: sp302,
			caption: '',
			filename: '2024-06-26-112022.jpg'
		},
		{
			image: sp303,
			caption: '',
			filename: '2024-06-26-112534.jpg'
		},
		{
			image: sp304,
			caption: '',
			filename: '2024-06-26-142428.jpg'
		},
		{
			image: sp305,
			caption: '',
			filename: '2024-06-26-143841.jpg'
		},
		{
			image: sp306,
			caption: '',
			filename: '2024-06-26-180752.jpg'
		},
		{
			image: sp307,
			caption: '',
			filename: '2024-06-27-143247.jpg'
		},
		{
			image: sp308,
			caption: '',
			filename: '2024-06-28-102906.jpg'
		},
		{
			image: sp309,
			caption: '',
			filename: '2024-06-28-115300.jpg'
		},
		{
			image: sp310,
			caption: '',
			filename: '2024-06-28-144634.jpg'
		},
		{
			image: sp311,
			caption: '',
			filename: '2024-06-29-120818.jpg'
		},
		{
			image: sp312,
			caption: '',
			filename: '2024-06-29-125415.jpg'
		},
		{
			image: sp313,
			caption: '',
			filename: '2024-06-29-125527.jpg'
		},
		{
			image: sp314,
			caption: '',
			filename: '2024-06-29-131652.jpg'
		},
		{
			image: sp315,
			caption: '',
			filename: '2024-06-29-142658.jpg'
		},
		{
			image: sp316,
			caption: '',
			filename: '2024-06-29-174400.jpg'
		},
		{
			image: sp317,
			caption: '',
			filename: '2024-06-30-130700.jpg'
		},
		{
			image: sp318,
			caption: '',
			filename: '2024-06-30-134209.jpg'
		},
		{
			image: sp319,
			caption: '',
			filename: '2024-06-30-150150.jpg'
		},
		{
			image: sp320,
			caption: '',
			filename: '2024-06-30-150831.jpg'
		},
		{
			image: sp321,
			caption: '',
			filename: '2024-06-30-151650.jpg'
		},
		{
			image: sp322,
			caption: '',
			filename: '2024-07-01-130651.jpg'
		},
		{
			image: sp323,
			caption: '',
			filename: '2024-07-01-133346.jpg'
		},
		{
			image: sp324,
			caption: '',
			filename: '2024-07-01-144607.jpg'
		},
		{
			image: sp325,
			caption: '',
			filename: '2024-07-02-121554.jpg'
		},
		{
			image: sp326,
			caption: '',
			filename: '2024-07-02-144743.jpg'
		},
		{
			image: sp327,
			caption: '',
			filename: '2024-07-04-113005.jpg'
		}
	];
</script>

<div class="container wall-art-page">
	<div class="top-matter">
		<HomeIcon fontSize="clamp(10px, 1.75vw, 20px)" linked={true} />
		<div class="title">{title}</div>
		<Spacer fontSize="clamp(10px, 1.75vw, 20px)" />
	</div>
	<main class="album-page">
		{#each imagesArray as img, index}
			<div class="thumbnail">
				<button
					class="thumbnail-button"
					aria-label="Enlarge photograph {index + 1} of {title}"
					onclick={() => imageModal.open(index)}
				>
					<enhanced:img
						src={img.image}
						sizes="(min-width:1920px) 1800px, (min-width:1080px) 1080px, (min-width:768px) 768px"
						alt=""
					/>
				</button>
				<div class="caption">{@html img.caption}</div>
				<div class="filename">({@html img.filename})</div>
			</div>
		{/each}
	</main>
</div>

<ImageModal bind:this={imageModal} {imagesArray} {title} />

<style>
	enhanced\:img {
		border: 1px solid black;
		box-shadow: 0 0 0.5em 0.15em grey;
		height: auto;
		width: 100%;
	}
</style>
