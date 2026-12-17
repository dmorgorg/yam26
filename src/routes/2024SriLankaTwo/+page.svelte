<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';

	let title = '2024 Sri Lanka II';
	let imageModal = $state();

	import sl201 from '#lib/images/2024SriLanka/03/2024-03-01-102540.jpg?enhanced';
	import sl202 from '#lib/images/2024SriLanka/03/2024-03-02-091034.jpg?enhanced';
	import sl203 from '#lib/images/2024SriLanka/03/2024-03-02-094046.jpg?enhanced';
	import sl204 from '#lib/images/2024SriLanka/03/2024-03-02-101402.jpg?enhanced';
	import sl205 from '#lib/images/2024SriLanka/03/2024-03-04-083502.jpg?enhanced';
	import sl206 from '#lib/images/2024SriLanka/03/2024-03-04-083522.jpg?enhanced';
	import sl207 from '#lib/images/2024SriLanka/03/2024-03-04-092059.jpg?enhanced';
	import sl208 from '#lib/images/2024SriLanka/03/2024-03-04-093410.jpg?enhanced';
	import sl209 from '#lib/images/2024SriLanka/03/2024-03-04-093550.jpg?enhanced';
	import sl210 from '#lib/images/2024SriLanka/03/2024-03-04-093852.jpg?enhanced';
	import sl211 from '#lib/images/2024SriLanka/03/2024-03-06-113635.jpg?enhanced';
	import sl212 from '#lib/images/2024SriLanka/03/2024-03-06-113643.jpg?enhanced';
	import sl213 from '#lib/images/2024SriLanka/03/2024-03-06-113703.jpg?enhanced';
	import sl214 from '#lib/images/2024SriLanka/03/2024-03-06-113725.jpg?enhanced';
	import sl215 from '#lib/images/2024SriLanka/03/2024-03-06-114013.jpg?enhanced';
	import sl216 from '#lib/images/2024SriLanka/03/2024-03-06-114031.jpg?enhanced';
	import sl217 from '#lib/images/2024SriLanka/03/2024-03-07-101354.jpg?enhanced';
	import sl218 from '#lib/images/2024SriLanka/03/2024-03-07-101440.jpg?enhanced';
	import sl219 from '#lib/images/2024SriLanka/03/2024-03-07-110817.jpg?enhanced';
	import sl220 from '#lib/images/2024SriLanka/03/2024-03-07-110823.jpg?enhanced';
	import sl221 from '#lib/images/2024SriLanka/03/2024-03-07-111159.jpg?enhanced';
	import sl222 from '#lib/images/2024SriLanka/03/2024-03-08-093152.jpg?enhanced';
	import sl223 from '#lib/images/2024SriLanka/03/2024-03-08-093204.jpg?enhanced';
	import sl224 from '#lib/images/2024SriLanka/03/2024-03-08-123242.jpg?enhanced';
	import sl225 from '#lib/images/2024SriLanka/03/2024-03-08-123245.jpg?enhanced';
	import sl226 from '#lib/images/2024SriLanka/03/2024-03-08-123319.jpg?enhanced';
	import sl227 from '#lib/images/2024SriLanka/03/2024-03-08-163327.jpg?enhanced';
	import sl228 from '#lib/images/2024SriLanka/03/2024-03-08-180953.jpg?enhanced';
	import sl229 from '#lib/images/2024SriLanka/03/2024-03-08-181006.jpg?enhanced';
	import sl230 from '#lib/images/2024SriLanka/03/2024-03-09-064224.jpg?enhanced';
	import sl231 from '#lib/images/2024SriLanka/03/2024-03-09-070642.jpg?enhanced';
	import sl232 from '#lib/images/2024SriLanka/03/2024-03-09-082713.jpg?enhanced';
	import sl233 from '#lib/images/2024SriLanka/03/2024-03-09-091807.jpg?enhanced';
	import sl234 from '#lib/images/2024SriLanka/03/2024-03-09-110712.jpg?enhanced';
	import sl235 from '#lib/images/2024SriLanka/03/2024-03-10-120932.jpg?enhanced';
	import sl236 from '#lib/images/2024SriLanka/03/2024-03-10-121055.jpg?enhanced';
	import sl237 from '#lib/images/2024SriLanka/03/2024-03-10-121243.jpg?enhanced';
	import sl238 from '#lib/images/2024SriLanka/03/2024-03-10-122333.jpg?enhanced';
	import sl239 from '#lib/images/2024SriLanka/03/2024-03-10-130202.jpg?enhanced';
	import sl240 from '#lib/images/2024SriLanka/03/2024-03-10-150254.jpg?enhanced';
	import sl241 from '#lib/images/2024SriLanka/03/2024-03-10-150555.jpg?enhanced';
	import sl242 from '#lib/images/2024SriLanka/03/2024-03-13-100149.jpg?enhanced';
	import sl243 from '#lib/images/2024SriLanka/03/2024-03-13-114919.jpg?enhanced';
	import sl244 from '#lib/images/2024SriLanka/03/2024-03-14-114953.jpg?enhanced';
	import sl245 from '#lib/images/2024SriLanka/03/2024-03-14-131246.jpg?enhanced';
	import sl246 from '#lib/images/2024SriLanka/03/2024-03-15-110349.jpg?enhanced';
	import sl247 from '#lib/images/2024SriLanka/03/2024-03-16-120902.jpg?enhanced';
	import sl248 from '#lib/images/2024SriLanka/03/2024-03-16-121021.jpg?enhanced';
	import sl249 from '#lib/images/2024SriLanka/03/2024-03-16-121237.jpg?enhanced';
	import sl250 from '#lib/images/2024SriLanka/03/2024-03-17-113555.jpg?enhanced';
	import sl251 from '#lib/images/2024SriLanka/03/2024-03-18-101449.jpg?enhanced';
	import sl252 from '#lib/images/2024SriLanka/03/2024-03-19-093440.jpg?enhanced';
	import sl253 from '#lib/images/2024SriLanka/03/2024-03-19-094013.jpg?enhanced';
	import sl254 from '#lib/images/2024SriLanka/03/2024-03-19-094059.jpg?enhanced';
	import sl255 from '#lib/images/2024SriLanka/03/2024-03-19-113409.jpg?enhanced';
	import sl256 from '#lib/images/2024SriLanka/03/2024-03-19-113414.jpg?enhanced';
	import sl257 from '#lib/images/2024SriLanka/03/2024-03-20-091221.jpg?enhanced';
	import sl258 from '#lib/images/2024SriLanka/03/2024-03-20-130629.jpg?enhanced';
	import sl259 from '#lib/images/2024SriLanka/03/2024-03-20-142433-1.jpg?enhanced';
	import sl260 from '#lib/images/2024SriLanka/03/2024-03-20-143326.jpg?enhanced';
	import sl261 from '#lib/images/2024SriLanka/03/2024-03-20-161408.jpg?enhanced';
	import sl262 from '#lib/images/2024SriLanka/03/2024-03-20-161826.jpg?enhanced';
	import sl263 from '#lib/images/2024SriLanka/03/2024-03-20-161831.jpg?enhanced';
	import sl264 from '#lib/images/2024SriLanka/03/2024-03-21-093940.jpg?enhanced';
	import sl265 from '#lib/images/2024SriLanka/03/2024-03-21-095729.jpg?enhanced';
	import sl266 from '#lib/images/2024SriLanka/03/2024-03-21-095744.jpg?enhanced';
	import sl267 from '#lib/images/2024SriLanka/03/2024-03-21-102729.jpg?enhanced';
	import sl268 from '#lib/images/2024SriLanka/03/2024-03-21-103142.jpg?enhanced';
	import sl269 from '#lib/images/2024SriLanka/03/2024-03-21-123510.jpg?enhanced';
	import sl270 from '#lib/images/2024SriLanka/03/2024-03-21-123817.jpg?enhanced';
	import sl271 from '#lib/images/2024SriLanka/03/2024-03-21-123831.jpg?enhanced';
	import sl272 from '#lib/images/2024SriLanka/03/2024-03-21-124417.jpg?enhanced';
	import sl273 from '#lib/images/2024SriLanka/03/2024-03-21-163757.jpg?enhanced';
	import sl274 from '#lib/images/2024SriLanka/03/2024-03-21-170905.jpg?enhanced';
	import sl275 from '#lib/images/2024SriLanka/03/2024-03-22-114318.jpg?enhanced';
	import sl276 from '#lib/images/2024SriLanka/03/2024-03-22-115139.jpg?enhanced';
	import sl277 from '#lib/images/2024SriLanka/03/2024-03-22-115758.jpg?enhanced';
	import sl278 from '#lib/images/2024SriLanka/03/2024-03-23-095701.jpg?enhanced';
	import sl279 from '#lib/images/2024SriLanka/03/2024-03-23-095705.jpg?enhanced';
	import sl280 from '#lib/images/2024SriLanka/03/2024-03-23-121812.jpg?enhanced';
	import sl281 from '#lib/images/2024SriLanka/03/2024-03-23-145140.jpg?enhanced';
	import sl282 from '#lib/images/2024SriLanka/03/2024-03-24-105649.jpg?enhanced';
	import sl283 from '#lib/images/2024SriLanka/03/2024-03-24-105703.jpg?enhanced';
	import sl284 from '#lib/images/2024SriLanka/03/2024-03-24-145022.jpg?enhanced';
	import sl285 from '#lib/images/2024SriLanka/03/2024-03-24-145109.jpg?enhanced';
	import sl286 from '#lib/images/2024SriLanka/03/2024-03-25-151310.jpg?enhanced';
	import sl287 from '#lib/images/2024SriLanka/03/2024-03-25-151342.jpg?enhanced';
	import sl288 from '#lib/images/2024SriLanka/03/2024-03-26-162328.jpg?enhanced';
	import sl289 from '#lib/images/2024SriLanka/03/2024-03-26-164001.jpg?enhanced';
	import sl290 from '#lib/images/2024SriLanka/03/2024-03-27-095648.jpg?enhanced';
	import sl291 from '#lib/images/2024SriLanka/03/2024-03-27-113757.jpg?enhanced';
	import sl292 from '#lib/images/2024SriLanka/03/2024-03-27-113812.jpg?enhanced';
	import sl293 from '#lib/images/2024SriLanka/03/2024-03-28-095803.jpg?enhanced';
	import sl294 from '#lib/images/2024SriLanka/03/2024-03-28-095820.jpg?enhanced';
	import sl295 from '#lib/images/2024SriLanka/03/2024-03-31-160524.jpg?enhanced';
	import sl296 from '#lib/images/2024SriLanka/03/IMG-20240311-WA0009.jpg?enhanced';
	import sl297 from '#lib/images/2024SriLanka/04/2024-04-01-150351.jpg?enhanced';
	import sl298 from '#lib/images/2024SriLanka/04/2024-04-01-150612.jpg?enhanced';
	import sl299 from '#lib/images/2024SriLanka/04/2024-04-01-150642.jpg?enhanced';
	import sl300 from '#lib/images/2024SriLanka/04/2024-04-01-150751.jpg?enhanced';
	import sl301 from '#lib/images/2024SriLanka/04/2024-04-05-102908.jpg?enhanced';
	import sl302 from '#lib/images/2024SriLanka/04/2024-04-05-103012.jpg?enhanced';
	import sl303 from '#lib/images/2024SriLanka/04/2024-04-06-104833.jpg?enhanced';
	import sl304 from '#lib/images/2024SriLanka/04/2024-04-06-111856.jpg?enhanced';
	import sl305 from '#lib/images/2024SriLanka/04/2024-04-07-091152.jpg?enhanced';
	import sl306 from '#lib/images/2024SriLanka/04/2024-04-07-122335.jpg?enhanced';
	import sl307 from '#lib/images/2024SriLanka/04/2024-04-08-103308.jpg?enhanced';
	import sl308 from '#lib/images/2024SriLanka/04/2024-04-08-104707.jpg?enhanced';
	import sl309 from '#lib/images/2024SriLanka/04/2024-04-08-105214.jpg?enhanced';
	import sl310 from '#lib/images/2024SriLanka/04/2024-04-08-115141.jpg?enhanced';
	import sl311 from '#lib/images/2024SriLanka/04/2024-04-08-134840.jpg?enhanced';
	import sl312 from '#lib/images/2024SriLanka/04/2024-04-10-135733.jpg?enhanced';
	import sl313 from '#lib/images/2024SriLanka/04/2024-04-10-163814.jpg?enhanced';
	import sl314 from '#lib/images/2024SriLanka/04/2024-04-10-164415.jpg?enhanced';
	import sl315 from '#lib/images/2024SriLanka/04/2024-04-10-164424.jpg?enhanced';
	import sl316 from '#lib/images/2024SriLanka/04/2024-04-10-170742.jpg?enhanced';
	import sl317 from '#lib/images/2024SriLanka/04/2024-04-10-171352.jpg?enhanced';
	import sl318 from '#lib/images/2024SriLanka/04/2024-04-10-173256.jpg?enhanced';
	import sl319 from '#lib/images/2024SriLanka/04/2024-04-14-130016.jpg?enhanced';
	import sl320 from '#lib/images/2024SriLanka/04/2024-04-14-132245.jpg?enhanced';
	import sl321 from '#lib/images/2024SriLanka/04/2024-04-14-132336.jpg?enhanced';
	import sl322 from '#lib/images/2024SriLanka/04/2024-04-14-133831-3.jpg?enhanced';
	import sl323 from '#lib/images/2024SriLanka/04/2024-04-27-204830.jpg?enhanced';
	import sl324 from '#lib/images/2024SriLanka/04/2024-04-27-204857.jpg?enhanced';
	import sl325 from '#lib/images/2024SriLanka/04/2024-04-27-204938.jpg?enhanced';
	import sl326 from '#lib/images/2024SriLanka/04/2024-04-27-205943.jpg?enhanced';
	import sl327 from '#lib/images/2024SriLanka/04/2024-04-29-174024.jpg?enhanced';
	import sl328 from '#lib/images/2024SriLanka/04/2024-04-29-181148.jpg?enhanced';
	import sl329 from '#lib/images/2024SriLanka/04/2024-04-29-183813.jpg?enhanced';

	export const imagesArray = [
		{
			image: sl201,
			caption: '',
			filename: '2024-03-01-102540.jpg'
		},
		{
			image: sl202,
			caption: '',
			filename: '2024-03-02-091034.jpg'
		},
		{
			image: sl203,
			caption: '',
			filename: '2024-03-02-094046.jpg'
		},
		{
			image: sl204,
			caption: '',
			filename: '2024-03-02-101402.jpg'
		},
		{
			image: sl205,
			caption: '',
			filename: '2024-03-04-083502.jpg'
		},
		{
			image: sl206,
			caption: '',
			filename: '2024-03-04-083522.jpg'
		},
		{
			image: sl207,
			caption: '',
			filename: '2024-03-04-092059.jpg'
		},
		{
			image: sl208,
			caption: '',
			filename: '2024-03-04-093410.jpg'
		},
		{
			image: sl209,
			caption: '',
			filename: '2024-03-04-093550.jpg'
		},
		{
			image: sl210,
			caption: '',
			filename: '2024-03-04-093852.jpg'
		},
		{
			image: sl211,
			caption: '',
			filename: '2024-03-06-113635.jpg'
		},
		{
			image: sl212,
			caption: '',
			filename: '2024-03-06-113643.jpg'
		},
		{
			image: sl213,
			caption: '',
			filename: '2024-03-06-113703.jpg'
		},
		{
			image: sl214,
			caption: '',
			filename: '2024-03-06-113725.jpg'
		},
		{
			image: sl215,
			caption: '',
			filename: '2024-03-06-114013.jpg'
		},
		{
			image: sl216,
			caption: '',
			filename: '2024-03-06-114031.jpg'
		},
		{
			image: sl217,
			caption: '',
			filename: '2024-03-07-101354.jpg'
		},
		{
			image: sl218,
			caption: '',
			filename: '2024-03-07-101440.jpg'
		},
		{
			image: sl219,
			caption: '',
			filename: '2024-03-07-110817.jpg'
		},
		{
			image: sl220,
			caption: '',
			filename: '2024-03-07-110823.jpg'
		},
		{
			image: sl221,
			caption: '',
			filename: '2024-03-07-111159.jpg'
		},
		{
			image: sl222,
			caption: '',
			filename: '2024-03-08-093152.jpg'
		},
		{
			image: sl223,
			caption: '',
			filename: '2024-03-08-093204.jpg'
		},
		{
			image: sl224,
			caption: '',
			filename: '2024-03-08-123242.jpg'
		},
		{
			image: sl225,
			caption: '',
			filename: '2024-03-08-123245.jpg'
		},
		{
			image: sl226,
			caption: '',
			filename: '2024-03-08-123319.jpg'
		},
		{
			image: sl227,
			caption: '',
			filename: '2024-03-08-163327.jpg'
		},
		{
			image: sl228,
			caption: '',
			filename: '2024-03-08-180953.jpg'
		},
		{
			image: sl229,
			caption: '',
			filename: '2024-03-08-181006.jpg'
		},
		{
			image: sl230,
			caption: '',
			filename: '2024-03-09-064224.jpg'
		},
		{
			image: sl231,
			caption: '',
			filename: '2024-03-09-070642.jpg'
		},
		{
			image: sl232,
			caption: '',
			filename: '2024-03-09-082713.jpg'
		},
		{
			image: sl233,
			caption: '',
			filename: '2024-03-09-091807.jpg'
		},
		{
			image: sl234,
			caption: '',
			filename: '2024-03-09-110712.jpg'
		},
		{
			image: sl235,
			caption: '',
			filename: '2024-03-10-120932.jpg'
		},
		{
			image: sl236,
			caption: '',
			filename: '2024-03-10-121055.jpg'
		},
		{
			image: sl237,
			caption: '',
			filename: '2024-03-10-121243.jpg'
		},
		{
			image: sl238,
			caption: '',
			filename: '2024-03-10-122333.jpg'
		},
		{
			image: sl239,
			caption: '',
			filename: '2024-03-10-130202.jpg'
		},
		{
			image: sl240,
			caption: '',
			filename: '2024-03-10-150254.jpg'
		},
		{
			image: sl241,
			caption: '',
			filename: '2024-03-10-150555.jpg'
		},
		{
			image: sl242,
			caption: '',
			filename: '2024-03-13-100149.jpg'
		},
		{
			image: sl243,
			caption: '',
			filename: '2024-03-13-114919.jpg'
		},
		{
			image: sl244,
			caption: '',
			filename: '2024-03-14-114953.jpg'
		},
		{
			image: sl245,
			caption: '',
			filename: '2024-03-14-131246.jpg'
		},
		{
			image: sl246,
			caption: '',
			filename: '2024-03-15-110349.jpg'
		},
		{
			image: sl247,
			caption: '',
			filename: '2024-03-16-120902.jpg'
		},
		{
			image: sl248,
			caption: '',
			filename: '2024-03-16-121021.jpg'
		},
		{
			image: sl249,
			caption: '',
			filename: '2024-03-16-121237.jpg'
		},
		{
			image: sl250,
			caption: '',
			filename: '2024-03-17-113555.jpg'
		},
		{
			image: sl251,
			caption: '',
			filename: '2024-03-18-101449.jpg'
		},
		{
			image: sl252,
			caption: '',
			filename: '2024-03-19-093440.jpg'
		},
		{
			image: sl253,
			caption: '',
			filename: '2024-03-19-094013.jpg'
		},
		{
			image: sl254,
			caption: '',
			filename: '2024-03-19-094059.jpg'
		},
		{
			image: sl255,
			caption: '',
			filename: '2024-03-19-113409.jpg'
		},
		{
			image: sl256,
			caption: '',
			filename: '2024-03-19-113414.jpg'
		},
		{
			image: sl257,
			caption: '',
			filename: '2024-03-20-091221.jpg'
		},
		{
			image: sl258,
			caption: '',
			filename: '2024-03-20-130629.jpg'
		},
		{
			image: sl259,
			caption: '',
			filename: '2024-03-20-142433-1.jpg'
		},
		{
			image: sl260,
			caption: '',
			filename: '2024-03-20-143326.jpg'
		},
		{
			image: sl261,
			caption: '',
			filename: '2024-03-20-161408.jpg'
		},
		{
			image: sl262,
			caption: '',
			filename: '2024-03-20-161826.jpg'
		},
		{
			image: sl263,
			caption: '',
			filename: '2024-03-20-161831.jpg'
		},
		{
			image: sl264,
			caption: '',
			filename: '2024-03-21-093940.jpg'
		},
		{
			image: sl265,
			caption: '',
			filename: '2024-03-21-095729.jpg'
		},
		{
			image: sl266,
			caption: '',
			filename: '2024-03-21-095744.jpg'
		},
		{
			image: sl267,
			caption: '',
			filename: '2024-03-21-102729.jpg'
		},
		{
			image: sl268,
			caption: '',
			filename: '2024-03-21-103142.jpg'
		},
		{
			image: sl269,
			caption: '',
			filename: '2024-03-21-123510.jpg'
		},
		{
			image: sl270,
			caption: '',
			filename: '2024-03-21-123817.jpg'
		},
		{
			image: sl271,
			caption: '',
			filename: '2024-03-21-123831.jpg'
		},
		{
			image: sl272,
			caption: '',
			filename: '2024-03-21-124417.jpg'
		},
		{
			image: sl273,
			caption: '',
			filename: '2024-03-21-163757.jpg'
		},
		{
			image: sl274,
			caption: '',
			filename: '2024-03-21-170905.jpg'
		},
		{
			image: sl275,
			caption: '',
			filename: '2024-03-22-114318.jpg'
		},
		{
			image: sl276,
			caption: '',
			filename: '2024-03-22-115139.jpg'
		},
		{
			image: sl277,
			caption: '',
			filename: '2024-03-22-115758.jpg'
		},
		{
			image: sl278,
			caption: '',
			filename: '2024-03-23-095701.jpg'
		},
		{
			image: sl279,
			caption: '',
			filename: '2024-03-23-095705.jpg'
		},
		{
			image: sl280,
			caption: '',
			filename: '2024-03-23-121812.jpg'
		},
		{
			image: sl281,
			caption: '',
			filename: '2024-03-23-145140.jpg'
		},
		{
			image: sl282,
			caption: '',
			filename: '2024-03-24-105649.jpg'
		},
		{
			image: sl283,
			caption: '',
			filename: '2024-03-24-105703.jpg'
		},
		{
			image: sl284,
			caption: '',
			filename: '2024-03-24-145022.jpg'
		},
		{
			image: sl285,
			caption: '',
			filename: '2024-03-24-145109.jpg'
		},
		{
			image: sl286,
			caption: '',
			filename: '2024-03-25-151310.jpg'
		},
		{
			image: sl287,
			caption: '',
			filename: '2024-03-25-151342.jpg'
		},
		{
			image: sl288,
			caption: '',
			filename: '2024-03-26-162328.jpg'
		},
		{
			image: sl289,
			caption: '',
			filename: '2024-03-26-164001.jpg'
		},
		{
			image: sl290,
			caption: '',
			filename: '2024-03-27-095648.jpg'
		},
		{
			image: sl291,
			caption: '',
			filename: '2024-03-27-113757.jpg'
		},
		{
			image: sl292,
			caption: '',
			filename: '2024-03-27-113812.jpg'
		},
		{
			image: sl293,
			caption: '',
			filename: '2024-03-28-095803.jpg'
		},
		{
			image: sl294,
			caption: '',
			filename: '2024-03-28-095820.jpg'
		},
		{
			image: sl295,
			caption: '',
			filename: '2024-03-31-160524.jpg'
		},
		{
			image: sl296,
			caption: '',
			filename: 'IMG-20240311-WA0009.jpg'
		},
		{
			image: sl297,
			caption: '',
			filename: '2024-04-01-150351.jpg'
		},
		{
			image: sl298,
			caption: '',
			filename: '2024-04-01-150612.jpg'
		},
		{
			image: sl299,
			caption: '',
			filename: '2024-04-01-150642.jpg'
		},
		{
			image: sl300,
			caption: '',
			filename: '2024-04-01-150751.jpg'
		},
		{
			image: sl301,
			caption: '',
			filename: '2024-04-05-102908.jpg'
		},
		{
			image: sl302,
			caption: '',
			filename: '2024-04-05-103012.jpg'
		},
		{
			image: sl303,
			caption: '',
			filename: '2024-04-06-104833.jpg'
		},
		{
			image: sl304,
			caption: '',
			filename: '2024-04-06-111856.jpg'
		},
		{
			image: sl305,
			caption: '',
			filename: '2024-04-07-091152.jpg'
		},
		{
			image: sl306,
			caption: '',
			filename: '2024-04-07-122335.jpg'
		},
		{
			image: sl307,
			caption: '',
			filename: '2024-04-08-103308.jpg'
		},
		{
			image: sl308,
			caption: '',
			filename: '2024-04-08-104707.jpg'
		},
		{
			image: sl309,
			caption: '',
			filename: '2024-04-08-105214.jpg'
		},
		{
			image: sl310,
			caption: '',
			filename: '2024-04-08-115141.jpg'
		},
		{
			image: sl311,
			caption: '',
			filename: '2024-04-08-134840.jpg'
		},
		{
			image: sl312,
			caption: '',
			filename: '2024-04-10-135733.jpg'
		},
		{
			image: sl313,
			caption: '',
			filename: '2024-04-10-163814.jpg'
		},
		{
			image: sl314,
			caption: '',
			filename: '2024-04-10-164415.jpg'
		},
		{
			image: sl315,
			caption: '',
			filename: '2024-04-10-164424.jpg'
		},
		{
			image: sl316,
			caption: '',
			filename: '2024-04-10-170742.jpg'
		},
		{
			image: sl317,
			caption: '',
			filename: '2024-04-10-171352.jpg'
		},
		{
			image: sl318,
			caption: '',
			filename: '2024-04-10-173256.jpg'
		},
		{
			image: sl319,
			caption: '',
			filename: '2024-04-14-130016.jpg'
		},
		{
			image: sl320,
			caption: '',
			filename: '2024-04-14-132245.jpg'
		},
		{
			image: sl321,
			caption: '',
			filename: '2024-04-14-132336.jpg'
		},
		{
			image: sl322,
			caption: '',
			filename: '2024-04-14-133831-3.jpg'
		},
		{
			image: sl323,
			caption: '',
			filename: '2024-04-27-204830.jpg'
		},
		{
			image: sl324,
			caption: '',
			filename: '2024-04-27-204857.jpg'
		},
		{
			image: sl325,
			caption: '',
			filename: '2024-04-27-204938.jpg'
		},
		{
			image: sl326,
			caption: '',
			filename: '2024-04-27-205943.jpg'
		},
		{
			image: sl327,
			caption: '',
			filename: '2024-04-29-174024.jpg'
		},
		{
			image: sl328,
			caption: '',
			filename: '2024-04-29-181148.jpg'
		},
		{
			image: sl329,
			caption: '',
			filename: '2024-04-29-183813.jpg'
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
