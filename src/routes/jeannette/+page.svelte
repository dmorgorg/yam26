<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';

	let title = 'Jeannette Elisabeth Morgan/Blanc';
	let imageModal = $state();

	// const modules = /** @type {Record<string, import('@sveltejs/enhanced-img').Picture>} */ (
	// 	import.meta.glob('/src/lib/images/jeannette/*.jpg', {
	// 		eager: true,
	// 		query: { enhanced: true },
	// 		import: 'default'
	// 	})
	// );

	// /** @param {string} name */
	// const img = (name) => ({
	// 	image: modules[`/src/lib/images/jeannette/${name}`],
	// 	filename: name
	// });

	import jem001 from '#lib/images/jeannette/1948ish.jpg?enhanced';
	import jem002 from '#lib/images/jeannette/1950registration.jpg?enhanced';
	import jem003 from '#lib/images/jeannette/1952.jpg?enhanced';
	import jem004 from '#lib/images/jeannette/1953.jpg?enhanced';
	import jem005 from '#lib/images/jeannette/1953c.jpg?enhanced';
	import jem006 from '#lib/images/jeannette/1953d.jpg?enhanced'; // has Nicolas so at least 1958
	import jem007 from '#lib/images/jeannette/1953e.jpg?enhanced';
	import jem008 from '#lib/images/jeannette/1953f.jpg?enhanced';
	import jem009 from '#lib/images/jeannette/1954.jpg?enhanced';
	import jem010 from '#lib/images/jeannette/1954b.jpg?enhanced';
	import jem011 from '#lib/images/jeannette/1958a.jpg?enhanced';
	import jem012 from '#lib/images/jeannette/1958b.jpg?enhanced';
	import jem013 from '#lib/images/jeannette/1959b.jpg?enhanced';
	import jem014 from '#lib/images/jeannette/1960.jpg?enhanced';
	import jem015 from '#lib/images/jeannette/1960b.jpg?enhanced';
	import jem016 from '#lib/images/jeannette/1964.jpg?enhanced';
	import jem017 from '#lib/images/jeannette/1964a.jpg?enhanced';
	import jem018 from '#lib/images/jeannette/1964b.jpg?enhanced';
	import jem019 from '#lib/images/jeannette/1964c.jpg?enhanced';
	import jem020 from '#lib/images/jeannette/1964d.jpg?enhanced';
	// import jem021 from '#lib/images/jeannette/1964e.jpg?enhanced';
	// import jem022 from '#lib/images/jeannette/1964f.jpg?enhanced';
	// import jem023 from '#lib/images/jeannette/1964g.jpg?enhanced';
	// import jem024 from '#lib/images/jeannette/1964h.jpg?enhanced';
	// import jem025 from '#lib/images/jeannette/1964i.jpg?enhanced';
	// import jem026 from '#lib/images/jeannette/1965ish.jpg?enhanced';
	// import jem027 from '#lib/images/jeannette/1966.jpg?enhanced';
	// import jem028 from '#lib/images/jeannette/1966a.jpg?enhanced';
	// import jem029 from '#lib/images/jeannette/1966b.jpg?enhanced';
	// import jem030 from '#lib/images/jeannette/1980passport.jpg?enhanced';
	// import jem031 from '#lib/images/jeannette/1990ish.jpg?enhanced';
	// import jem032 from '#lib/images/jeannette/1993.jpg?enhanced';
	// import jem033 from '#lib/images/jeannette/1993b.jpg?enhanced';
	// import jem034 from '#lib/images/jeannette/1993bc.jpg?enhanced';
	// import jem035 from '#lib/images/jeannette/1993c.jpg?enhanced';
	// import jem036 from '#lib/images/jeannette/1993d.jpg?enhanced';
	// import jem037 from '#lib/images/jeannette/1993e.jpg?enhanced';
	// import jem038 from '#lib/images/jeannette/1995ish.jpg?enhanced';
	// import jem039 from '#lib/images/jeannette/1997.jpg?enhanced';
	// import jem040 from '#lib/images/jeannette/1998ish.jpg?enhanced';
	// import jem041 from '#lib/images/jeannette/2000ish.jpg?enhanced';
	// import jem042 from '#lib/images/jeannette/2000ishB.jpg?enhanced';
	// import jem043 from '#lib/images/jeannette/2000ishC.jpg?enhanced';
	// import jem044 from '#lib/images/jeannette/2008-07-01-170627.jpg?enhanced';
	// import jem045 from '#lib/images/jeannette/2008-07-12-141040.jpg?enhanced';
	// import jem046 from '#lib/images/jeannette/2008-07-14-182542.jpg?enhanced';
	// import jem047 from '#lib/images/jeannette/2008-07-14-183301.jpg?enhanced';
	// import jem048 from '#lib/images/jeannette/2009-07-12-133136.jpg?enhanced';
	// import jem049 from '#lib/images/jeannette/2009-07-12-133702.jpg?enhanced';
	// import jem050 from '#lib/images/jeannette/2009-07-12-182816.jpg?enhanced';
	// import jem051 from '#lib/images/jeannette/2009-07-14-183508.jpg?enhanced';
	// import jem052 from '#lib/images/jeannette/2011-05-21-004152.jpg?enhanced';
	// import jem053 from '#lib/images/jeannette/2011-05-21-004158.jpg?enhanced';
	// import jem054 from '#lib/images/jeannette/2011-05-21-065343.jpg?enhanced';
	// import jem055 from '#lib/images/jeannette/2011-06-29-183530.jpg?enhanced';
	// import jem056 from '#lib/images/jeannette/2011-07-01-111748.jpg?enhanced';
	// import jem057 from '#lib/images/jeannette/2011-07-01-210504.jpg?enhanced';
	// import jem058 from '#lib/images/jeannette/2011-07-01-212210.jpg?enhanced';
	// import jem059 from '#lib/images/jeannette/2011-07-10-174538.jpg?enhanced';
	// import jem060 from '#lib/images/jeannette/2011-07-14-213122.jpg?enhanced';
	// import jem061 from '#lib/images/jeannette/2011-07-16-163750.jpg?enhanced';
	// import jem062 from '#lib/images/jeannette/2011-07-21-123606.jpg?enhanced';
	// import jem063 from '#lib/images/jeannette/2011-07-27-191954.jpg?enhanced';
	// import jem064 from '#lib/images/jeannette/2011-07-28-161713.jpg?enhanced';
	// import jem065 from '#lib/images/jeannette/2011-07-28-164750.jpg?enhanced';
	// import jem066 from '#lib/images/jeannette/2011-07-28-165513.jpg?enhanced';
	// import jem067 from '#lib/images/jeannette/2011-11-18-045701.jpg?enhanced';
	// import jem068 from '#lib/images/jeannette/2011-11-19-053635-exportFull-2.jpg?enhanced';
	// import jem069 from '#lib/images/jeannette/2011-11-19-075250.jpg?enhanced';
	// import jem070 from '#lib/images/jeannette/2012-07-14-115014.jpg?enhanced';
	// import jem071 from '#lib/images/jeannette/2012-07-14-122810.jpg?enhanced';
	// import jem072 from '#lib/images/jeannette/2012-07-29-063809.jpg?enhanced';
	// import jem073 from '#lib/images/jeannette/2012-07-29-085157.jpg?enhanced';
	// import jem074 from '#lib/images/jeannette/2012-07-29-085412.jpg?enhanced';
	// import jem075 from '#lib/images/jeannette/2012-07-29-210330.jpg?enhanced';
	// import jem076 from '#lib/images/jeannette/2012-07-29-222304.jpg?enhanced';
	// import jem077 from '#lib/images/jeannette/2012-08-26-195052.jpg?enhanced';
	// import jem078 from '#lib/images/jeannette/2012-08-26-221351.jpg?enhanced';
	// import jem079 from '#lib/images/jeannette/198008b.jpg?enhanced';
	// import jem080 from '#lib/images/jeannette/198104Lanzarote.jpg?enhanced';
	// import jem081 from '#lib/images/jeannette/198104LanzaroteB.jpg?enhanced';
	// import jem082 from '#lib/images/jeannette/20241129_0002.jpg?enhanced';
	// import jem083 from '#lib/images/jeannette/20241129_0004.jpg?enhanced';
	// import jem084 from '#lib/images/jeannette/20241129_0012.jpg?enhanced';
	// import jem085 from '#lib/images/jeannette/20241129_0014.jpg?enhanced';
	// import jem086 from '#lib/images/jeannette/20241130_0006.jpg?enhanced';
	// import jem087 from '#lib/images/jeannette/20241130_0007.jpg?enhanced';
	// import jem088 from '#lib/images/jeannette/20241130_0010.jpg?enhanced';
	// import jem089 from '#lib/images/jeannette/20241130_0011.jpg?enhanced';
	// import jem090 from '#lib/images/jeannette/20241130_0012.jpg?enhanced';
	// import jem091 from '#lib/images/jeannette/20241130_0017.jpg?enhanced';
	// import jem092 from '#lib/images/jeannette/20241130_0018.jpg?enhanced';
	// import jem093 from '#lib/images/jeannette/20241130_0019.jpg?enhanced';
	// import jem094 from '#lib/images/jeannette/20241130_0020.jpg?enhanced';
	// import jem095 from '#lib/images/jeannette/20241130_0022_0001.jpg?enhanced';
	// import jem096 from '#lib/images/jeannette/20241130_0022.jpg?enhanced';
	// import jem097 from '#lib/images/jeannette/20241130_0023.jpg?enhanced';
	// import jem098 from '#lib/images/jeannette/20241130_0024.jpg?enhanced';
	// import jem099 from '#lib/images/jeannette/20241201_001.jpg?enhanced';
	// import jem100 from '#lib/images/jeannette/20241201_0002.jpg?enhanced';
	// import jem101 from '#lib/images/jeannette/20241201_002.jpg?enhanced';
	// import jem102 from '#lib/images/jeannette/20241201_003.jpg?enhanced';
	// import jem103 from '#lib/images/jeannette/1975.jpg?enhanced';
	// import jem104 from '#lib/images/jeannette/20241201_0003.jpg?enhanced';
	// import jem105 from '#lib/images/jeannette/20241201_0004.jpg?enhanced';

	/** @type {{ image: import('@sveltejs/enhanced-img').Picture, caption: string, filename?: string }[]} */
	export const imagesArray = [
		{
			image: jem001,
			caption: '1948'
		},
		{
			image: jem002,
			caption: '1950: UK Registration.'
		},
		{
			image: jem003,
			caption:
				'Newly born David Ren&eacute; with his dad, and Jeannette in the background. <br/>1952, Leeds, Yorkshire.'
		},
		{
			image: jem004,
			caption: 'David with Jeannette in 1952/53. Leeds, Yorkshire.'
		},
		{
			image: jem007,
			caption: 'Jeannette/Mummy with Aunty Margaret/Margot and David in 1952/53. Yorkshire.'
		},
		{
			image: jem008,
			caption: 'David at eight months. 1953, Berne, Switzerland.'
		},
		{
			image: jem013,
			caption: 'David with Grandma Blanc. 1953, Berne, Switzerland'
		},
		{
			image: jem005,
			caption: 'David in 1953. Austhorpe, Leeds, Yorkshire.'
		},
		// {
		// 	image: jem088,
		// 	caption: 'David: always such a happy child. 1954, Leeds, Yorkshire.'
		// },
		{
			image: jem009,
			caption: 'With father-in-law Harry and sister-in-law Edna. 1954, Leeds, Yorkshire.'
		},
		{
			image: jem010,
			caption: 'Back in Switzerland. 1954, Berne, Switzerland.'
		},
		{
			image: jem011,
			caption: 'With Nicolas in her arms, and David. 1958, Austhorpe, Leeds, Yorkshire'
		},
		{
			image: jem012,
			caption: 'David (left), Frank and Chris. 1958.'
		},
		{
			image: jem006,
			caption:
				'David (holding Nicolas), Christian and Daddy (Francis/Frank)<br/> in 1958. Austhorpe, Leeds, Yorkshire.'
		},
		// {
		// 	image: jem092,
		// 	caption: 'Our Heinkel, the bubble car. 1959, Yorkshire.'
		// },
		// {
		// 	image: jem094,
		// 	caption: 'Our Heinkel, the bubble car. 1959, Yorkshire.'
		// },
		// {
		// 	image: jem089,
		// 	caption: 'A day trip to the seaside. 1961?, Scarborough, Yorkshire.'
		// },
		// {
		// 	image: jem096,
		// 	caption: ' 1961?, Scarborough, Yorkshire.'
		// },
		// {
		// 	image: jem093,
		// 	caption: 'Jeannette and Nicolas. 1961?, Scarborough, Yorkshire.'
		// },
		// {
		// 	image: jem090,
		// 	caption: 'Jeannette and Nicolas: A day out on the moors. 1960, Yorkshire.'
		// },
		{
			image: jem014,
			caption: 'Jeannette at the Clock Tower. 1960, Berne, Switzerland'
		},
		{
			image: jem015,
			caption: 'Jeannette with schoolfriends. 1960, Berne, Switzerland'
		},
		// {
		// 	image: jem082,
		// 	caption: 'The kids partying hard. 1963?, London'
		// },
		// {
		// 	image: jem095,
		// 	caption: 'A Sunday stroll up in Greenwich Park. 1963?, London.'
		// },
		{
			image: jem016,
			caption: 'Nicolas, David, Chris, Margaret and Frank. 1964, London.'
		},
		{
			image: jem017,
			caption: 'Surviving the summer heat in the back garden. 1964, Greenwich, London.'
		},
		{
			image: jem018,
			caption: 'Nicolas, Jeannette and Frank, in the back garden. 1964, Greenwich, London.'
		},
		{
			image: jem019,
			caption: 'Frank, outside number 82. 1964, Ashburnham Grove, Greenwich, London.'
		},
		// {
		// 	image: jem024,
		// 	caption: 'On the ferry from Dover to Ostend. 1964.'
		// },
		{
			image: jem020,
			caption:
				"Chris, Frank, Nicolas and Jeannette, on a summer roadtrip to visit Jeannette's family. <br/>Shirts and ties for travel for the young ones! 1964, somewhere in Germany."
		}
		// {
		// 	image: jem021,
		// 	caption: '1964, Berne, Switzerland.'
		// },
		// {
		// 	image: jem022,
		// 	caption: '1964, Berne, Switzerland.'
		// },
		// {
		// 	image: jem023,
		// 	caption: "Jeannette's parents, Jeannette, Chris, Nicolas and David. 1964, Berne, Switzerland"
		// },
		// {
		// 	image: jem025,
		// 	caption: '1964, Berne, Switzerland'
		// },
		// {
		// 	image: jem026,
		// 	caption:
		// 		'Jeannette, in the back garden. <br/>1965 or thereabouts, Ashburnham Grove, Greenwich, London.'
		// },
		// {
		// 	image: jem027,
		// 	caption: 'Jeannette and Nicolas on some now-forgotten family holiday in England. 1966.'
		// },
		// {
		// 	image: jem099,
		// 	caption: 'About to leave home for Switzerland. <br/>1964?, Greenwich, London'
		// },
		// {
		// 	image: jem098,
		// 	caption:
		// 		'On the ferry to Ostend for another summer road trip to Switzerland. <br/>1964?, Somewhere between England and Belgium.'
		// },
		// {
		// 	image: jem097,
		// 	caption: 'Overnight camping spot in the Black Forest. <br/>1964?, Somewhere in Germany.'
		// },
		// {
		// 	image: jem101,
		// 	caption: 'A quiet spot for the night. <br/>1964?, Somewhere in Germany.'
		// },
		// {
		// 	image: jem100,
		// 	caption: 'In Canada, visiting Dave and Bev. 2024 '
		// },
		// {
		// 	image: jem102,
		// 	caption: 'Alongside the Cutty Sark. <br/>1965?, Greenwich, London.'
		// },
		// {
		// 	image: jem028,
		// 	caption: 'Family holiday in Switzerland? Released from the tyranny of school uniforms! 1966.'
		// },
		// {
		// 	image: jem030,
		// 	caption: 'Swiss passport, 1975.'
		// },
		// {
		// 	image: jem079,
		// 	caption: 'With Frank in Kananaskis. 1980?, Chain Lakes, Kananaskis, Alberta'
		// },
		// {
		// 	image: jem080,
		// 	caption: 'In Lanzarote. 1981?, Canary Islands, Spain'
		// },
		// {
		// 	image: jem081,
		// 	caption: 'In Lanzarote. 1981?, Canary Islands, Spain'
		// },
		// {
		// 	image: jem091,
		// 	caption: 'Jeannette, teacher. 1990?, London.'
		// },
		// {
		// 	image: jem087,
		// 	caption: 'Bev and Jeannette. 1998? Calgary, Canada.'
		// },
		// {
		// 	image: jem031,
		// 	caption: 'Frank and Jeannette visiting Canada. Around 1990, Drumheller, Alberta, Canada.'
		// },
		// {
		// 	image: jem034,
		// 	caption:
		// 		'Jeannette in the Canyonlands, on a long drive from Canada to Texas. February, 1993, Canyonlands National Park, Utah, US.'
		// },
		// {
		// 	image: jem035,
		// 	caption: 'Jeannette somewhere around Moab. 1993, Utah, US.'
		// },
		// {
		// 	image: jem036,
		// 	caption: 'Jeannette at Delicate Arch in the Arches National Park. 1993, Utah, US'
		// },
		// {
		// 	image: jem032,
		// 	caption:
		// 		'A postcard to Frank, from El Paso, Texas, after Jeannette and Dave had driven down from Canada<br/> in winter. 1993, El Paso, Texas, US.'
		// },
		// {
		// 	image: jem033,
		// 	caption: 'Jeannette and Andrea, exploring a Texas ghost town. 1993, Texas, US.'
		// },
		// {
		// 	image: jem037,
		// 	caption: '1993, El Paso, Texas, US'
		// },
		// {
		// 	image: jem038,
		// 	caption:
		// 		"Jeannette's brother Ren&eacute;, on their cross-Canada drive. <br/>1995, somewhere in central Canada."
		// },
		// {
		// 	image: jem084,
		// 	caption: 'Ren&eacute; and Jeannette. 1996? Switzerland'
		// },
		// {
		// 	image: jem039,
		// 	caption: 'Frank, Jeannette and Andrea. 1997'
		// },
		// {
		// 	image: jem040,
		// 	caption:
		// 		"Back row: Joe, Edna, Ren&eacute;, Jeannette and Frank <br/> Front Row: Bev, Sabrina, Dave, Nicolas, Marc, Chris and Andrea.<br/>Gathered in Switzerland for Ren&eacute;'s 65th birthday. "
		// },
		// {
		// 	image: jem085,
		// 	caption:
		// 		'Frank, Chris, Dave, Ren&eacute; and Gina. (Photo by Jeannette?) <br/>1985, Golden, British Columbia'
		// },
		// {
		// 	image: jem086,
		// 	caption: 'Nicolas, Andrea and Grandma. 1997?, Calgary, Canada.'
		// },
		// {
		// 	image: jem041,
		// 	caption: 'Jeannette and Ren&eacute; in Canada again. 2000?, Calgary, Alberta, Canada.'
		// },
		// {
		// 	image: jem042,
		// 	caption: 'Jeannette and Nicolas. 2000?, Calgary, Alberta, Canada.'
		// },
		// {
		// 	image: jem043,
		// 	caption: 'Jeannette and Nicolas. 2000?, Calgary, Alberta, Canada.'
		// },
		// {
		// 	image: jem044,
		// 	caption: 'In Canada, visiting Dave and Bev. 2008, Calgary.'
		// },
		// {
		// 	image: jem045,
		// 	caption: 'In Canada, visiting Dave and Bev. 2008, Calgary.'
		// },
		// {
		// 	image: jem046,
		// 	caption: 'Celebrating her 76th birthday in Canada. 2008, Calgary.'
		// },
		// {
		// 	image: jem047,
		// 	caption: 'On her 76th birthday in Canada. 2008, Calgary.'
		// },
		// {
		// 	image: jem029,
		// 	caption: 'In Canada, visiting the Calgary contingent. 2009 '
		// },
		// {
		// 	image: jem048,
		// 	caption: 'Going to an outdoor show in the badlands. 2009, Drumheller, Alberta, Canada '
		// },
		// {
		// 	image: jem049,
		// 	caption: 'July, 2009, Drumheller, Alberta, Canada '
		// },
		// {
		// 	image: jem050,
		// 	caption: 'July 2009, Drumheller, Alberta, Canada '
		// },
		// {
		// 	image: jem051,
		// 	caption: 'Happy 77th, Mum! July 2009, Calgary, Alberta, Canada '
		// },
		// {
		// 	image: jem052,
		// 	caption: 'Ashburnham Grove. May 2011, Greenwich, London.'
		// },
		// {
		// 	image: jem053,
		// 	caption: 'Ashburnham Grove. May 2011, Greenwich, London.'
		// },
		// {
		// 	image: jem054,
		// 	caption: "With Frank, at his senior's home. May 2011, Lewisham, London."
		// },
		// {
		// 	image: jem055,
		// 	caption: "Attending one of Nicolas\' soccer games. June 2011, Calgary, Canada."
		// },
		// {
		// 	image: jem064,
		// 	caption: 'A picnic at Two Jack Lake. July 2011, Banff, Canada.'
		// },
		// {
		// 	image: jem065,
		// 	caption: 'A picnic at Two Jack Lake. July 2011, Banff, Canada.'
		// },
		// {
		// 	image: jem066,
		// 	caption: 'A picnic at Two Jack Lake. July 2011, Banff, Canada.'
		// },
		// {
		// 	image: jem056,
		// 	caption: 'Jeannette took a tumble and needed some treatment. July 2011, Calgary, Canada.'
		// },
		// {
		// 	image: jem057,
		// 	caption: 'Jeannette. July 2011, Calgary, Canada.'
		// },
		// {
		// 	image: jem058,
		// 	caption: 'Jeannette. July 2011, Calgary, Canada.'
		// },
		// {
		// 	image: jem059,
		// 	caption: 'Jeannette. July 2011, Calgary, Canada.'
		// },
		// {
		// 	image: jem060,
		// 	caption: 'Jeannette at 79 years young. July 2011, Calgary, Canada.'
		// },
		// {
		// 	image: jem061,
		// 	caption:
		// 		'A complication from her ankle injury, involving an errant blood clot, required a hospital stay. <br/>July 2011, Calgary, Canada.'
		// },
		// {
		// 	image: jem062,
		// 	caption: 'Jeannette and Bev. July 2011, Calgary, Canada.'
		// },
		// {
		// 	image: jem063,
		// 	caption:
		// 		'Jeannette heading home from her eventful, and unfortunately last, Canada trip. <br/>July 2011, Calgary, Canada.'
		// },
		// {
		// 	image: jem067,
		// 	caption: "Frank's funeral. November 2011, Leeds, Yorkshire."
		// },
		// {
		// 	image: jem068,
		// 	caption: 'Revisiting old memories up in Leeds. November 2011, Leeds, Yorkshire.'
		// },
		// {
		// 	image: jem069,
		// 	caption: 'Up in Leeds. November 2011, Leeds, Yorkshire.'
		// },
		// {
		// 	image: jem070,
		// 	caption: 'Her 80th, in the Ashburnham Arms. July 2012, Greenwich, London'
		// },
		// {
		// 	image: jem071,
		// 	caption: 'Her 80th, in the Ashburnham Arms. July 2012, Greenwich, London'
		// },
		// {
		// 	image: jem072,
		// 	caption:
		// 		'The 80th celebratory Danube cruise! <br/>July 2012, somewhere alongside the Danube in Germany'
		// },
		// {
		// 	image: jem073,
		// 	caption: 'July 2012, somewhere alongside the Danube in Germany'
		// },
		// {
		// 	image: jem074,
		// 	caption: 'July 2012, somewhere alongside the Danube in Germany'
		// },
		// {
		// 	image: jem075,
		// 	caption: 'July 2012, somewhere on the Danube in Germany'
		// },
		// {
		// 	image: jem076,
		// 	caption: 'July 2012, somewhere on the Danube in Germany'
		// },
		// {
		// 	image: jem077,
		// 	caption: "Out to celebrate Dave's 60th. August 2012, London"
		// },
		// {
		// 	image: jem078,
		// 	caption: 'With Georgia. August 2012, London'
		// },
		// {
		// 	image: jem083,
		// 	caption: ''
		// },
		// {
		// 	image: jem103,
		// 	caption: ''
		// },
		// {
		// 	image: jem104,
		// 	caption: ''
		// },
		// {
		// 	image: jem105,
		// 	caption: ''
		// }
	];
</script>

<div class="container wall-art-page">
	<div class="top-matter">
		<HomeIcon fontSize="clamp(10px, 1.75vw, 20px)" linked={true} />
		<div class="title">{title}</div>
		<Spacer fontSize="clamp(10px, 1.75vw, 20px)" />
	</div>
	<main>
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
				{#if img.filename}
					<span class="filename">({img.filename})</span>
				{/if}
			</div>
		{/each}
	</main>
</div>

<ImageModal bind:this={imageModal} {imagesArray} {title} />

<style>
	/* .container {
		font-family: text;
	} */

	.thumbnail {
		min-width: 250px;
		text-align: center;
		width: 15%;

		enhanced\:img {
			border: 1px solid black;
			box-shadow: 0 0 0.5em 0.15em grey;
			height: auto;

			width: 100%;
		}
	}

	.thumbnail-button {
		width: 100%;
		padding: 0;
		border: 0;
		background: transparent;
		cursor: zoom-in;
	}
</style>
