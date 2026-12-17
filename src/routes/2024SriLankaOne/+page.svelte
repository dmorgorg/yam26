<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';

	let title = '2024 Sri Lanka I';
	let imageModal = $state();

	import sl001 from '#lib/images/2024SriLanka/01/2024-01-19-032548-PR.jpg?enhanced';
	import sl002 from '#lib/images/2024SriLanka/01/2024-01-19-032635-PR.jpg?enhanced';
	import sl003 from '#lib/images/2024SriLanka/01/2024-01-19-032757-PR.jpg?enhanced';
	import sl004 from '#lib/images/2024SriLanka/01/2024-01-19-033722-PR.jpg?enhanced';
	import sl005 from '#lib/images/2024SriLanka/01/2024-01-19-033832-PR.jpg?enhanced';
	import sl006 from '#lib/images/2024SriLanka/01/2024-01-21-041804.jpg?enhanced';
	import sl007 from '#lib/images/2024SriLanka/01/2024-01-21-041812.jpg?enhanced';
	import sl008 from '#lib/images/2024SriLanka/01/2024-01-21-043610.jpg?enhanced';
	import sl009 from '#lib/images/2024SriLanka/01/2024-01-21-045453.jpg?enhanced';
	import sl010 from '#lib/images/2024SriLanka/01/2024-01-21-045708.jpg?enhanced';
	import sl011 from '#lib/images/2024SriLanka/01/2024-01-23-030441.jpg?enhanced';
	import sl012 from '#lib/images/2024SriLanka/01/2024-01-23-031346.jpg?enhanced';
	import sl013 from '#lib/images/2024SriLanka/01/2024-01-24-225731.jpg?enhanced';
	import sl014 from '#lib/images/2024SriLanka/01/2024-01-25-215646.jpg?enhanced';
	import sl015 from '#lib/images/2024SriLanka/01/2024-01-25-225317.jpg?enhanced';
	import sl016 from '#lib/images/2024SriLanka/01/2024-01-25-234959.jpg?enhanced';
	import sl017 from '#lib/images/2024SriLanka/01/2024-01-27-010852.jpg?enhanced';
	import sl018 from '#lib/images/2024SriLanka/01/2024-01-31-004641.jpg?enhanced';
	import sl019 from '#lib/images/2024SriLanka/02/2024-02-01-000823.jpg?enhanced';
	import sl020 from '#lib/images/2024SriLanka/02/2024-02-01-012321.jpg?enhanced';
	import sl021 from '#lib/images/2024SriLanka/02/2024-02-02-005651.jpg?enhanced';
	import sl022 from '#lib/images/2024SriLanka/02/2024-02-02-212136.jpg?enhanced';
	import sl023 from '#lib/images/2024SriLanka/02/2024-02-02-214459.jpg?enhanced';
	import sl024 from '#lib/images/2024SriLanka/02/2024-02-02-214924.jpg?enhanced';
	import sl025 from '#lib/images/2024SriLanka/02/2024-02-02-215557.jpg?enhanced';
	import sl026 from '#lib/images/2024SriLanka/02/2024-02-02-232315.jpg?enhanced';
	import sl027 from '#lib/images/2024SriLanka/02/2024-02-02-233310.jpg?enhanced';
	import sl028 from '#lib/images/2024SriLanka/02/2024-02-02-233336.jpg?enhanced';
	import sl029 from '#lib/images/2024SriLanka/02/2024-02-03-011118.jpg?enhanced';
	import sl030 from '#lib/images/2024SriLanka/02/2024-02-03-011327.jpg?enhanced';
	import sl031 from '#lib/images/2024SriLanka/02/2024-02-03-224426.jpg?enhanced';
	import sl032 from '#lib/images/2024SriLanka/02/2024-02-03-224510.jpg?enhanced';
	import sl033 from '#lib/images/2024SriLanka/02/2024-02-05-015808.jpg?enhanced';
	import sl034 from '#lib/images/2024SriLanka/02/2024-02-05-015824.jpg?enhanced';
	import sl035 from '#lib/images/2024SriLanka/02/2024-02-05-224300.jpg?enhanced';
	import sl036 from '#lib/images/2024SriLanka/02/2024-02-06-014523.jpg?enhanced';
	import sl037 from '#lib/images/2024SriLanka/02/2024-02-06-015357.jpg?enhanced';
	import sl038 from '#lib/images/2024SriLanka/02/2024-02-06-021929.jpg?enhanced';
	import sl039 from '#lib/images/2024SriLanka/02/2024-02-06-024332.jpg?enhanced';
	import sl040 from '#lib/images/2024SriLanka/02/2024-02-08-205554.jpg?enhanced';
	import sl041 from '#lib/images/2024SriLanka/02/2024-02-08-214108.jpg?enhanced';
	import sl042 from '#lib/images/2024SriLanka/02/2024-02-08-214321.jpg?enhanced';
	import sl043 from '#lib/images/2024SriLanka/02/2024-02-08-223325.jpg?enhanced';
	import sl044 from '#lib/images/2024SriLanka/02/2024-02-09-011119-PR.jpg?enhanced';
	import sl045 from '#lib/images/2024SriLanka/02/2024-02-09-211634.jpg?enhanced';
	import sl046 from '#lib/images/2024SriLanka/02/2024-02-09-220408-PR.jpg?enhanced';
	import sl047 from '#lib/images/2024SriLanka/02/2024-02-09-220430-PR.jpg?enhanced';
	import sl048 from '#lib/images/2024SriLanka/02/2024-02-09-220520-PR.jpg?enhanced';
	import sl049 from '#lib/images/2024SriLanka/02/2024-02-10-223737-PR.jpg?enhanced';
	import sl050 from '#lib/images/2024SriLanka/02/2024-02-10-224457.jpg?enhanced';
	import sl051 from '#lib/images/2024SriLanka/02/2024-02-11-022542.jpg?enhanced';
	import sl052 from '#lib/images/2024SriLanka/02/2024-02-11-022553.jpg?enhanced';
	import sl053 from '#lib/images/2024SriLanka/02/2024-02-12-091952.jpg?enhanced';
	import sl054 from '#lib/images/2024SriLanka/02/2024-02-12-092758.jpg?enhanced';
	import sl055 from '#lib/images/2024SriLanka/02/2024-02-16-150531.jpg?enhanced';
	import sl056 from '#lib/images/2024SriLanka/02/2024-02-16-151515.jpg?enhanced';
	import sl057 from '#lib/images/2024SriLanka/02/2024-02-16-171623.jpg?enhanced';
	import sl058 from '#lib/images/2024SriLanka/02/2024-02-16-172825.jpg?enhanced';
	import sl059 from '#lib/images/2024SriLanka/02/2024-02-16-173211.jpg?enhanced';
	import sl060 from '#lib/images/2024SriLanka/02/2024-02-18-130517.jpg?enhanced';
	import sl061 from '#lib/images/2024SriLanka/02/2024-02-18-130522.jpg?enhanced';
	import sl062 from '#lib/images/2024SriLanka/02/2024-02-18-134611.jpg?enhanced';
	import sl063 from '#lib/images/2024SriLanka/02/2024-02-19-063943.jpg?enhanced';
	import sl064 from '#lib/images/2024SriLanka/02/2024-02-19-064423.jpg?enhanced';
	import sl065 from '#lib/images/2024SriLanka/02/2024-02-19-065329-PR.jpg?enhanced';
	import sl066 from '#lib/images/2024SriLanka/02/2024-02-19-065610-PR.jpg?enhanced';
	import sl067 from '#lib/images/2024SriLanka/02/2024-02-19-071125-PR.jpg?enhanced';
	import sl068 from '#lib/images/2024SriLanka/02/2024-02-19-071125.jpg?enhanced';
	import sl069 from '#lib/images/2024SriLanka/02/2024-02-19-071903.jpg?enhanced';
	import sl070 from '#lib/images/2024SriLanka/02/2024-02-19-072119.jpg?enhanced';
	import sl071 from '#lib/images/2024SriLanka/02/2024-02-19-072136.jpg?enhanced';
	import sl072 from '#lib/images/2024SriLanka/02/2024-02-19-072214.jpg?enhanced';
	import sl073 from '#lib/images/2024SriLanka/02/2024-02-19-072248.jpg?enhanced';
	import sl074 from '#lib/images/2024SriLanka/02/2024-02-19-074138.jpg?enhanced';
	import sl075 from '#lib/images/2024SriLanka/02/2024-02-19-074819.jpg?enhanced';
	import sl076 from '#lib/images/2024SriLanka/02/2024-02-19-075014.jpg?enhanced';
	import sl077 from '#lib/images/2024SriLanka/02/2024-02-19-080801-PR.jpg?enhanced';
	import sl078 from '#lib/images/2024SriLanka/02/2024-02-19-080801.jpg?enhanced';
	import sl079 from '#lib/images/2024SriLanka/02/2024-02-19-081338.jpg?enhanced';
	import sl080 from '#lib/images/2024SriLanka/02/2024-02-19-081432.jpg?enhanced';
	import sl081 from '#lib/images/2024SriLanka/02/2024-02-19-083508-PR.jpg?enhanced';
	import sl082 from '#lib/images/2024SriLanka/02/2024-02-19-084132.jpg?enhanced';
	import sl083 from '#lib/images/2024SriLanka/02/2024-02-19-085128.jpg?enhanced';
	import sl084 from '#lib/images/2024SriLanka/02/2024-02-19-101324.jpg?enhanced';
	import sl085 from '#lib/images/2024SriLanka/02/2024-02-19-105648.jpg?enhanced';
	import sl086 from '#lib/images/2024SriLanka/02/2024-02-19-112937.jpg?enhanced';
	import sl087 from '#lib/images/2024SriLanka/02/2024-02-19-113001.jpg?enhanced';
	import sl088 from '#lib/images/2024SriLanka/02/2024-02-19-124620.jpg?enhanced';
	import sl089 from '#lib/images/2024SriLanka/02/2024-02-19-124626.jpg?enhanced';
	import sl090 from '#lib/images/2024SriLanka/02/2024-02-19-140349.jpg?enhanced';
	import sl091 from '#lib/images/2024SriLanka/02/2024-02-19-145456-PR.jpg?enhanced';
	import sl092 from '#lib/images/2024SriLanka/02/2024-02-19-145507-PR.jpg?enhanced';
	import sl093 from '#lib/images/2024SriLanka/02/2024-02-19-145542-PR.jpg?enhanced';
	import sl094 from '#lib/images/2024SriLanka/02/2024-02-19-145655-PR.jpg?enhanced';
	import sl095 from '#lib/images/2024SriLanka/02/2024-02-19-145815-PR.jpg?enhanced';
	import sl096 from '#lib/images/2024SriLanka/02/2024-02-19-145927-PR.jpg?enhanced';
	import sl097 from '#lib/images/2024SriLanka/02/2024-02-19-150824-PR.jpg?enhanced';
	import sl098 from '#lib/images/2024SriLanka/02/2024-02-19-160806.jpg?enhanced';
	import sl099 from '#lib/images/2024SriLanka/02/2024-02-19-161217.jpg?enhanced';
	import sl100 from '#lib/images/2024SriLanka/02/2024-02-19-162303.jpg?enhanced';
	import sl101 from '#lib/images/2024SriLanka/02/2024-02-19-162433.jpg?enhanced';
	import sl102 from '#lib/images/2024SriLanka/02/2024-02-19-173730.jpg?enhanced';
	import sl103 from '#lib/images/2024SriLanka/02/2024-02-20-115456.jpg?enhanced';
	import sl104 from '#lib/images/2024SriLanka/02/2024-02-20-134259.jpg?enhanced';
	import sl105 from '#lib/images/2024SriLanka/02/2024-02-20-151409.jpg?enhanced';
	import sl106 from '#lib/images/2024SriLanka/02/2024-02-21-145603.jpg?enhanced';
	import sl107 from '#lib/images/2024SriLanka/02/2024-02-21-145642.jpg?enhanced';
	import sl108 from '#lib/images/2024SriLanka/02/2024-02-21-150018.jpg?enhanced';
	import sl109 from '#lib/images/2024SriLanka/02/2024-02-22-095547.jpg?enhanced';
	import sl110 from '#lib/images/2024SriLanka/02/2024-02-22-095941.jpg?enhanced';
	import sl111 from '#lib/images/2024SriLanka/02/2024-02-22-100009.jpg?enhanced';
	import sl112 from '#lib/images/2024SriLanka/02/2024-02-22-104142.jpg?enhanced';
	import sl113 from '#lib/images/2024SriLanka/02/2024-02-22-113315.jpg?enhanced';
	import sl114 from '#lib/images/2024SriLanka/02/2024-02-22-125650.jpg?enhanced';
	import sl115 from '#lib/images/2024SriLanka/02/2024-02-22-144336.jpg?enhanced';
	import sl116 from '#lib/images/2024SriLanka/02/2024-02-22-174652.jpg?enhanced';
	import sl117 from '#lib/images/2024SriLanka/02/2024-02-22-174704.jpg?enhanced';
	import sl118 from '#lib/images/2024SriLanka/02/2024-02-22-180935.jpg?enhanced';
	import sl119 from '#lib/images/2024SriLanka/02/2024-02-22-181118.jpg?enhanced';
	import sl120 from '#lib/images/2024SriLanka/02/2024-02-23-091407.jpg?enhanced';
	import sl121 from '#lib/images/2024SriLanka/02/2024-02-23-131733.jpg?enhanced';
	import sl122 from '#lib/images/2024SriLanka/02/2024-02-23-140841.jpg?enhanced';
	import sl123 from '#lib/images/2024SriLanka/02/2024-02-23-143600.jpg?enhanced';
	import sl124 from '#lib/images/2024SriLanka/02/2024-02-23-162914.jpg?enhanced';
	import sl125 from '#lib/images/2024SriLanka/02/2024-02-23-163228.jpg?enhanced';
	import sl126 from '#lib/images/2024SriLanka/02/2024-02-23-172501.jpg?enhanced';
	import sl127 from '#lib/images/2024SriLanka/02/2024-02-23-172521.jpg?enhanced';
	import sl128 from '#lib/images/2024SriLanka/02/2024-02-23-172648.jpg?enhanced';
	import sl129 from '#lib/images/2024SriLanka/02/2024-02-23-172827.jpg?enhanced';
	import sl130 from '#lib/images/2024SriLanka/02/2024-02-24-180913.jpg?enhanced';
	import sl131 from '#lib/images/2024SriLanka/02/2024-02-24-180928.jpg?enhanced';
	import sl132 from '#lib/images/2024SriLanka/02/2024-02-24-182036.jpg?enhanced';
	import sl133 from '#lib/images/2024SriLanka/02/2024-02-24-182108.jpg?enhanced';
	import sl134 from '#lib/images/2024SriLanka/02/2024-02-24-182249.jpg?enhanced';
	import sl135 from '#lib/images/2024SriLanka/02/2024-02-25-105930.jpg?enhanced';
	import sl136 from '#lib/images/2024SriLanka/02/2024-02-25-115039.jpg?enhanced';
	import sl137 from '#lib/images/2024SriLanka/02/2024-02-25-122008.jpg?enhanced';
	import sl138 from '#lib/images/2024SriLanka/02/2024-02-25-122625.jpg?enhanced';
	import sl139 from '#lib/images/2024SriLanka/02/2024-02-26-102247.jpg?enhanced';
	import sl140 from '#lib/images/2024SriLanka/02/2024-02-26-102808.jpg?enhanced';
	import sl141 from '#lib/images/2024SriLanka/02/2024-02-26-102817.jpg?enhanced';
	import sl142 from '#lib/images/2024SriLanka/02/2024-02-26-110611.jpg?enhanced';
	import sl143 from '#lib/images/2024SriLanka/02/2024-02-26-111126.jpg?enhanced';
	import sl144 from '#lib/images/2024SriLanka/02/2024-02-26-111303.jpg?enhanced';
	import sl145 from '#lib/images/2024SriLanka/02/2024-02-26-113421.jpg?enhanced';
	import sl146 from '#lib/images/2024SriLanka/02/2024-02-26-113619.jpg?enhanced';
	import sl147 from '#lib/images/2024SriLanka/02/2024-02-26-114454.jpg?enhanced';
	import sl148 from '#lib/images/2024SriLanka/02/2024-02-27-104453.jpg?enhanced';
	import sl149 from '#lib/images/2024SriLanka/02/2024-02-27-105041.jpg?enhanced';
	import sl150 from '#lib/images/2024SriLanka/02/2024-02-28-105535.jpg?enhanced';
	import sl151 from '#lib/images/2024SriLanka/02/2024-02-28-110323.jpg?enhanced';
	import sl152 from '#lib/images/2024SriLanka/02/2024-02-28-110655.jpg?enhanced';
	import sl153 from '#lib/images/2024SriLanka/02/2024-02-28-110813.jpg?enhanced';
	import sl154 from '#lib/images/2024SriLanka/02/2024-02-28-120503.jpg?enhanced';
	import sl155 from '#lib/images/2024SriLanka/02/2024-02-28-135204.jpg?enhanced';
	import sl156 from '#lib/images/2024SriLanka/02/2024-02-28-144658.jpg?enhanced';
	import sl157 from '#lib/images/2024SriLanka/02/2024-02-28-152722.jpg?enhanced';
	import sl158 from '#lib/images/2024SriLanka/02/2024-02-29-140204.jpg?enhanced';
	import sl159 from '#lib/images/2024SriLanka/02/2024-02-29-150825.jpg?enhanced';
	import sl160 from '#lib/images/2024SriLanka/02/2024-02-29-153240.jpg?enhanced';
	import sl161 from '#lib/images/2024SriLanka/02/2024-02-29-154428.jpg?enhanced';
	import sl162 from '#lib/images/2024SriLanka/02/2024-02-29-154810.jpg?enhanced';

	export const imagesArray = [
		{
			image: sl001,
			caption: '',
			filename: '2024-01-19-032548-PR.jpg'
		},
		{
			image: sl002,
			caption: '',
			filename: '2024-01-19-032635-PR.jpg'
		},
		{
			image: sl003,
			caption: '',
			filename: '2024-01-19-032757-PR.jpg'
		},
		{
			image: sl004,
			caption: '',
			filename: '2024-01-19-033722-PR.jpg'
		},
		{
			image: sl005,
			caption: '',
			filename: '2024-01-19-033832-PR.jpg'
		},
		{
			image: sl006,
			caption: '',
			filename: '2024-01-21-041804.jpg'
		},
		{
			image: sl007,
			caption: '',
			filename: '2024-01-21-041812.jpg'
		},
		{
			image: sl008,
			caption: '',
			filename: '2024-01-21-043610.jpg'
		},
		{
			image: sl009,
			caption: '',
			filename: '2024-01-21-045453.jpg'
		},
		{
			image: sl010,
			caption: '',
			filename: '2024-01-21-045708.jpg'
		},
		{
			image: sl011,
			caption: '',
			filename: '2024-01-23-030441.jpg'
		},
		{
			image: sl012,
			caption: '',
			filename: '2024-01-23-031346.jpg'
		},
		{
			image: sl013,
			caption: '',
			filename: '2024-01-24-225731.jpg'
		},
		{
			image: sl014,
			caption: '',
			filename: '2024-01-25-215646.jpg'
		},
		{
			image: sl015,
			caption: '',
			filename: '2024-01-25-225317.jpg'
		},
		{
			image: sl016,
			caption: '',
			filename: '2024-01-25-234959.jpg'
		},
		{
			image: sl017,
			caption: '',
			filename: '2024-01-27-010852.jpg'
		},
		{
			image: sl018,
			caption: '',
			filename: '2024-01-31-004641.jpg'
		},
		{
			image: sl019,
			caption: '',
			filename: '2024-02-01-000823.jpg'
		},
		{
			image: sl020,
			caption: '',
			filename: '2024-02-01-012321.jpg'
		},
		{
			image: sl021,
			caption: '',
			filename: '2024-02-02-005651.jpg'
		},
		{
			image: sl022,
			caption: '',
			filename: '2024-02-02-212136.jpg'
		},
		{
			image: sl023,
			caption: '',
			filename: '2024-02-02-214459.jpg'
		},
		{
			image: sl024,
			caption: '',
			filename: '2024-02-02-214924.jpg'
		},
		{
			image: sl025,
			caption: '',
			filename: '2024-02-02-215557.jpg'
		},
		{
			image: sl026,
			caption: '',
			filename: '2024-02-02-232315.jpg'
		},
		{
			image: sl027,
			caption: '',
			filename: '2024-02-02-233310.jpg'
		},
		{
			image: sl028,
			caption: '',
			filename: '2024-02-02-233336.jpg'
		},
		{
			image: sl029,
			caption: '',
			filename: '2024-02-03-011118.jpg'
		},
		{
			image: sl030,
			caption: '',
			filename: '2024-02-03-011327.jpg'
		},
		{
			image: sl031,
			caption: '',
			filename: '2024-02-03-224426.jpg'
		},
		{
			image: sl032,
			caption: '',
			filename: '2024-02-03-224510.jpg'
		},
		{
			image: sl033,
			caption: '',
			filename: '2024-02-05-015808.jpg'
		},
		{
			image: sl034,
			caption: '',
			filename: '2024-02-05-015824.jpg'
		},
		{
			image: sl035,
			caption: '',
			filename: '2024-02-05-224300.jpg'
		},
		{
			image: sl036,
			caption: '',
			filename: '2024-02-06-014523.jpg'
		},
		{
			image: sl037,
			caption: '',
			filename: '2024-02-06-015357.jpg'
		},
		{
			image: sl038,
			caption: '',
			filename: '2024-02-06-021929.jpg'
		},
		{
			image: sl039,
			caption: '',
			filename: '2024-02-06-024332.jpg'
		},
		{
			image: sl040,
			caption: '',
			filename: '2024-02-08-205554.jpg'
		},
		{
			image: sl041,
			caption: '',
			filename: '2024-02-08-214108.jpg'
		},
		{
			image: sl042,
			caption: '',
			filename: '2024-02-08-214321.jpg'
		},
		{
			image: sl043,
			caption: '',
			filename: '2024-02-08-223325.jpg'
		},
		{
			image: sl044,
			caption: '',
			filename: '2024-02-09-011119-PR.jpg'
		},
		{
			image: sl045,
			caption: '',
			filename: '2024-02-09-211634.jpg'
		},
		{
			image: sl046,
			caption: '',
			filename: '2024-02-09-220408-PR.jpg'
		},
		{
			image: sl047,
			caption: '',
			filename: '2024-02-09-220430-PR.jpg'
		},
		{
			image: sl048,
			caption: '',
			filename: '2024-02-09-220520-PR.jpg'
		},
		{
			image: sl049,
			caption: '',
			filename: '2024-02-10-223737-PR.jpg'
		},
		{
			image: sl050,
			caption: '',
			filename: '2024-02-10-224457.jpg'
		},
		{
			image: sl051,
			caption: '',
			filename: '2024-02-11-022542.jpg'
		},
		{
			image: sl052,
			caption: '',
			filename: '2024-02-11-022553.jpg'
		},
		{
			image: sl053,
			caption: '',
			filename: '2024-02-12-091952.jpg'
		},
		{
			image: sl054,
			caption: '',
			filename: '2024-02-12-092758.jpg'
		},
		{
			image: sl055,
			caption: '',
			filename: '2024-02-16-150531.jpg'
		},
		{
			image: sl056,
			caption: '',
			filename: '2024-02-16-151515.jpg'
		},
		{
			image: sl057,
			caption: '',
			filename: '2024-02-16-171623.jpg'
		},
		{
			image: sl058,
			caption: '',
			filename: '2024-02-16-172825.jpg'
		},
		{
			image: sl059,
			caption: '',
			filename: '2024-02-16-173211.jpg'
		},
		{
			image: sl060,
			caption: '',
			filename: '2024-02-18-130517.jpg'
		},
		{
			image: sl061,
			caption: '',
			filename: '2024-02-18-130522.jpg'
		},
		{
			image: sl062,
			caption: '',
			filename: '2024-02-18-134611.jpg'
		},
		{
			image: sl063,
			caption: '',
			filename: '2024-02-19-063943.jpg'
		},
		{
			image: sl064,
			caption: '',
			filename: '2024-02-19-064423.jpg'
		},
		{
			image: sl065,
			caption: '',
			filename: '2024-02-19-065329-PR.jpg'
		},
		{
			image: sl066,
			caption: '',
			filename: '2024-02-19-065610-PR.jpg'
		},
		{
			image: sl067,
			caption: '',
			filename: '2024-02-19-071125-PR.jpg'
		},
		{
			image: sl068,
			caption: '',
			filename: '2024-02-19-071125.jpg'
		},
		{
			image: sl069,
			caption: '',
			filename: '2024-02-19-071903.jpg'
		},
		{
			image: sl070,
			caption: '',
			filename: '2024-02-19-072119.jpg'
		},
		{
			image: sl071,
			caption: '',
			filename: '2024-02-19-072136.jpg'
		},
		{
			image: sl072,
			caption: '',
			filename: '2024-02-19-072214.jpg'
		},
		{
			image: sl073,
			caption: '',
			filename: '2024-02-19-072248.jpg'
		},
		{
			image: sl074,
			caption: '',
			filename: '2024-02-19-074138.jpg'
		},
		{
			image: sl075,
			caption: '',
			filename: '2024-02-19-074819.jpg'
		},
		{
			image: sl076,
			caption: '',
			filename: '2024-02-19-075014.jpg'
		},
		{
			image: sl077,
			caption: '',
			filename: '2024-02-19-080801-PR.jpg'
		},
		{
			image: sl078,
			caption: '',
			filename: '2024-02-19-080801.jpg'
		},
		{
			image: sl079,
			caption: '',
			filename: '2024-02-19-081338.jpg'
		},
		{
			image: sl080,
			caption: '',
			filename: '2024-02-19-081432.jpg'
		},
		{
			image: sl081,
			caption: '',
			filename: '2024-02-19-083508-PR.jpg'
		},
		{
			image: sl082,
			caption: '',
			filename: '2024-02-19-084132.jpg'
		},
		{
			image: sl083,
			caption: '',
			filename: '2024-02-19-085128.jpg'
		},
		{
			image: sl084,
			caption: '',
			filename: '2024-02-19-101324.jpg'
		},
		{
			image: sl085,
			caption: '',
			filename: '2024-02-19-105648.jpg'
		},
		{
			image: sl086,
			caption: '',
			filename: '2024-02-19-112937.jpg'
		},
		{
			image: sl087,
			caption: '',
			filename: '2024-02-19-113001.jpg'
		},
		{
			image: sl088,
			caption: '',
			filename: '2024-02-19-124620.jpg'
		},
		{
			image: sl089,
			caption: '',
			filename: '2024-02-19-124626.jpg'
		},
		{
			image: sl090,
			caption: '',
			filename: '2024-02-19-140349.jpg'
		},
		{
			image: sl091,
			caption: '',
			filename: '2024-02-19-145456-PR.jpg'
		},
		{
			image: sl092,
			caption: '',
			filename: '2024-02-19-145507-PR.jpg'
		},
		{
			image: sl093,
			caption: '',
			filename: '2024-02-19-145542-PR.jpg'
		},
		{
			image: sl094,
			caption: '',
			filename: '2024-02-19-145655-PR.jpg'
		},
		{
			image: sl095,
			caption: '',
			filename: '2024-02-19-145815-PR.jpg'
		},
		{
			image: sl096,
			caption: '',
			filename: '2024-02-19-145927-PR.jpg'
		},
		{
			image: sl097,
			caption: '',
			filename: '2024-02-19-150824-PR.jpg'
		},
		{
			image: sl098,
			caption: '',
			filename: '2024-02-19-160806.jpg'
		},
		{
			image: sl099,
			caption: '',
			filename: '2024-02-19-161217.jpg'
		},
		{
			image: sl100,
			caption: '',
			filename: '2024-02-19-162303.jpg'
		},
		{
			image: sl101,
			caption: '',
			filename: '2024-02-19-162433.jpg'
		},
		{
			image: sl102,
			caption: '',
			filename: '2024-02-19-173730.jpg'
		},
		{
			image: sl103,
			caption: '',
			filename: '2024-02-20-115456.jpg'
		},
		{
			image: sl104,
			caption: '',
			filename: '2024-02-20-134259.jpg'
		},
		{
			image: sl105,
			caption: '',
			filename: '2024-02-20-151409.jpg'
		},
		{
			image: sl106,
			caption: '',
			filename: '2024-02-21-145603.jpg'
		},
		{
			image: sl107,
			caption: '',
			filename: '2024-02-21-145642.jpg'
		},
		{
			image: sl108,
			caption: '',
			filename: '2024-02-21-150018.jpg'
		},
		{
			image: sl109,
			caption: '',
			filename: '2024-02-22-095547.jpg'
		},
		{
			image: sl110,
			caption: '',
			filename: '2024-02-22-095941.jpg'
		},
		{
			image: sl111,
			caption: '',
			filename: '2024-02-22-100009.jpg'
		},
		{
			image: sl112,
			caption: '',
			filename: '2024-02-22-104142.jpg'
		},
		{
			image: sl113,
			caption: '',
			filename: '2024-02-22-113315.jpg'
		},
		{
			image: sl114,
			caption: '',
			filename: '2024-02-22-125650.jpg'
		},
		{
			image: sl115,
			caption: '',
			filename: '2024-02-22-144336.jpg'
		},
		{
			image: sl116,
			caption: '',
			filename: '2024-02-22-174652.jpg'
		},
		{
			image: sl117,
			caption: '',
			filename: '2024-02-22-174704.jpg'
		},
		{
			image: sl118,
			caption: '',
			filename: '2024-02-22-180935.jpg'
		},
		{
			image: sl119,
			caption: '',
			filename: '2024-02-22-181118.jpg'
		},
		{
			image: sl120,
			caption: '',
			filename: '2024-02-23-091407.jpg'
		},
		{
			image: sl121,
			caption: '',
			filename: '2024-02-23-131733.jpg'
		},
		{
			image: sl122,
			caption: '',
			filename: '2024-02-23-140841.jpg'
		},
		{
			image: sl123,
			caption: '',
			filename: '2024-02-23-143600.jpg'
		},
		{
			image: sl124,
			caption: '',
			filename: '2024-02-23-162914.jpg'
		},
		{
			image: sl125,
			caption: '',
			filename: '2024-02-23-163228.jpg'
		},
		{
			image: sl126,
			caption: '',
			filename: '2024-02-23-172501.jpg'
		},
		{
			image: sl127,
			caption: '',
			filename: '2024-02-23-172521.jpg'
		},
		{
			image: sl128,
			caption: '',
			filename: '2024-02-23-172648.jpg'
		},
		{
			image: sl129,
			caption: '',
			filename: '2024-02-23-172827.jpg'
		},
		{
			image: sl130,
			caption: '',
			filename: '2024-02-24-180913.jpg'
		},
		{
			image: sl131,
			caption: '',
			filename: '2024-02-24-180928.jpg'
		},
		{
			image: sl132,
			caption: '',
			filename: '2024-02-24-182036.jpg'
		},
		{
			image: sl133,
			caption: '',
			filename: '2024-02-24-182108.jpg'
		},
		{
			image: sl134,
			caption: '',
			filename: '2024-02-24-182249.jpg'
		},
		{
			image: sl135,
			caption: '',
			filename: '2024-02-25-105930.jpg'
		},
		{
			image: sl136,
			caption: '',
			filename: '2024-02-25-115039.jpg'
		},
		{
			image: sl137,
			caption: '',
			filename: '2024-02-25-122008.jpg'
		},
		{
			image: sl138,
			caption: '',
			filename: '2024-02-25-122625.jpg'
		},
		{
			image: sl139,
			caption: '',
			filename: '2024-02-26-102247.jpg'
		},
		{
			image: sl140,
			caption: '',
			filename: '2024-02-26-102808.jpg'
		},
		{
			image: sl141,
			caption: '',
			filename: '2024-02-26-102817.jpg'
		},
		{
			image: sl142,
			caption: '',
			filename: '2024-02-26-110611.jpg'
		},
		{
			image: sl143,
			caption: '',
			filename: '2024-02-26-111126.jpg'
		},
		{
			image: sl144,
			caption: '',
			filename: '2024-02-26-111303.jpg'
		},
		{
			image: sl145,
			caption: '',
			filename: '2024-02-26-113421.jpg'
		},
		{
			image: sl146,
			caption: '',
			filename: '2024-02-26-113619.jpg'
		},
		{
			image: sl147,
			caption: '',
			filename: '2024-02-26-114454.jpg'
		},
		{
			image: sl148,
			caption: '',
			filename: '2024-02-27-104453.jpg'
		},
		{
			image: sl149,
			caption: '',
			filename: '2024-02-27-105041.jpg'
		},
		{
			image: sl150,
			caption: '',
			filename: '2024-02-28-105535.jpg'
		},
		{
			image: sl151,
			caption: '',
			filename: '2024-02-28-110323.jpg'
		},
		{
			image: sl152,
			caption: '',
			filename: '2024-02-28-110655.jpg'
		},
		{
			image: sl153,
			caption: '',
			filename: '2024-02-28-110813.jpg'
		},
		{
			image: sl154,
			caption: '',
			filename: '2024-02-28-120503.jpg'
		},
		{
			image: sl155,
			caption: '',
			filename: '2024-02-28-135204.jpg'
		},
		{
			image: sl156,
			caption: '',
			filename: '2024-02-28-144658.jpg'
		},
		{
			image: sl157,
			caption: '',
			filename: '2024-02-28-152722.jpg'
		},
		{
			image: sl158,
			caption: '',
			filename: '2024-02-29-140204.jpg'
		},
		{
			image: sl159,
			caption: '',
			filename: '2024-02-29-150825.jpg'
		},
		{
			image: sl160,
			caption: '',
			filename: '2024-02-29-153240.jpg'
		},
		{
			image: sl161,
			caption: '',
			filename: '2024-02-29-154428.jpg'
		},
		{
			image: sl162,
			caption: '',
			filename: '2024-02-29-154810.jpg'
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
