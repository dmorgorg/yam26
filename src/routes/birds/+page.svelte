<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import ImageModal from '#lib/components/ImageModal.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import '#lib/styling/app.scss';
	import { count } from '#lib/data/counts.svelte.js';

	import blackbird from '#lib/images/birds/2026/07/2026-07-29-181927-PR.jpg?enhanced';
	import chickadee from '#lib/images/birds/2026/09/2026-09-20-153938-16x9.jpg?enhanced';
	import coot from '#lib/images/birds/2026/07/2026-07-29-180634-PR.jpg?enhanced';
	import cormorant from '#lib/images/birds/2026/08/2026-08-03-165547-PR.jpg?enhanced';
	import crane from '#lib/images/birds/2026/09/2026-09-01-184805-PR-1.jpg?enhanced';
	import dove from '#lib/images/birds/2026/10/2026-10-08-155338-1.jpg?enhanced';
	import duck from '#lib/images/birds/2026/07/2026-07-31-164350-PR.jpg?enhanced';
	import kite from '#lib/images/birds/2010s/2012-11-12-082245-PR.jpg?enhanced';
	import egret from '#lib/images/birds/2010s/2012-10-17-094843-PR.jpg?enhanced';
	import finch from '#lib/images/birds/2026/07/2026-07-31-181733-PR.jpg?enhanced';
	import flycatcher from '#lib/images/birds/2026/08/2026-08-14-165124-PR.jpg?enhanced';
	import grebe from '#lib/images/birds/2026/07/2026-07-29-183328-PR.jpg?enhanced';
	import hawk from '#lib/images/birds/2026/08/2026-08-15-172737-PR.jpg?enhanced';
	import heron from '#lib/images/birds/2026/08/2026-08-17-172555-PR.jpg?enhanced';
	import ibis from '#lib/images/birds/2026/07/2026-07-22-170847.jpg?enhanced';
	import kingfisher from '#lib/images/birds/2010s/2012-11-11-095231-PR.jpg?enhanced';
	import lark from '#lib/images/birds/2026/10/2026-10-02-173138-1.jpg?enhanced';
	import loon from '#lib/images/birds/2026/10/2026-10-04-143041.jpg?enhanced';
	import magpie from '#lib/images/birds/2026/09/2026-09-02-173136-PR.jpg?enhanced';
	import nuthatch from '#lib/images/birds/2026/12/2026-12-05-160556-5.jpg?enhanced';
	import owl from '#lib/images/birds/2010s/2020-07-26-145608-1.jpg?enhanced';
	import osprey from '#lib/images/birds/2026/08/2026-08-17-170311-PR.jpg?enhanced';
	import parakeet from '#lib/images/birds/2024/2024-01-19-032700-PR.jpg?enhanced';
	import pelican from '#lib/images/birds/2026/07/2026-07-29-182931-PR.jpg?enhanced';
	import pipit from '#lib/images/birds/2026/10/2026-10-03-152602.jpg?enhanced';
	import plover from '#lib/images/birds/2026/08/2026-08-07-171909-PR.jpg?enhanced';
	import sandpiper from '#lib/images/birds/2026/07/2026-07-22-164146-1.jpg?enhanced';
	import shrike from '#lib/images/birds/2026/10/2026-10-03-131209.jpg?enhanced';
	import sparrow from '#lib/images/birds/2026/09/2026-09-28-180828-1.jpg?enhanced';
	import starling from '#lib/images/birds/2026/09/2026-09-18-180504.jpg?enhanced';
	import stilt from '#lib/images/birds/2026/08/2026-08-03-164608-PR.jpg?enhanced';
	import stork from '#lib/images/birds/2010s/2012-10-11-083129-PR.jpg?enhanced';
	import thrush from '#lib/images/birds/2026/10/2026-10-01-165710-1.jpg?enhanced';
	import tern from '#lib/images/birds/2026/08/2026-08-03-165914-PR.jpg?enhanced';
	import warbler from '#lib/images/birds/2026/09/2026-09-19-163850-16x9.jpg?enhanced';
	import waxwing from '#lib/images/birds/2026/07/2026-07-31-181837-1-PR.jpg?enhanced';
	import woodpecker from '#lib/images/birds/2026/07/2026-07-09-181356-PR.jpg?enhanced';

	let title = 'Birds';
	let imageModal = $state();

	// /** @type {{ image: import('@sveltejs/enhanced-img').Picture, caption: string, filename?: string }[]} */
	// export const imagesArray = [
	// 	{
	// 		image: wallArt01,
	// 		caption: 'Somewhere in South-East London (on my way to the train to the Portsmouth ferry)',
	// 		filename: '2024-05-02-125625.jpg'
	// 	},
	// 	{
	// 		image: wallArt02,
	// 		caption: 'South-East London',
	// 		filename: '2024-05-02-125643.jpg'
	// 	},
	// 	{
	// 		image: wallArt03,
	// 		caption: 'Oviedo',
	// 		filename: '2024-05-05-161813.jpg'
	// 	},
	// 	{
	// 		image: wallArt04,
	// 		caption: 'The Camino Primitivo starts in Oviedo',
	// 		filename: '2024-05-05-165729.jpg'
	// 	},
	// 	{
	// 		image: wallArt05,
	// 		caption: 'By the train station in Villamanin (between Pola de Lena and Le&oacute;n).',
	// 		filename: '2024-05-12-133951.jpg'
	// 	},
	// 	{
	// 		image: wallArt06,
	// 		caption: 'A bike shop on the outskirts of Le&oacute;n',
	// 		filename: '2024-05-12-180010.jpg'
	// 	},
	// 	{
	// 		image: wallArt07,
	// 		caption: 'Another bike shop on the outskirts of Le&oacute;n',
	// 		filename: '2024-05-12-180351.jpg'
	// 	}
	// ];
</script>

<div class="container">
	<div class="top-matter">
		<HomeIcon fontSize="clamp(10px, 1.75vw, 20px)" linked={true} />
		<div class="title">{title}</div>
		<Spacer fontSize="clamp(10px, 1.75vw, 20px)" />
	</div>
	<main class="bird-type-page-links">
		<a href="/birds/blackbirds">
			<div class="photo-link">
				<enhanced:img src={blackbird} alt="blackbirds" />
				Blackbirds, etc. ({count.blackbirds})
			</div>
		</a>
		<a href="/birds/chickadees">
			<div class="photo-link">
				<enhanced:img src={chickadee} alt="chickadee" />
				Chickadees ({count.chickadees})
			</div>
		</a>
		<a href="/birds/coots">
			<div class="photo-link">
				<enhanced:img src={coot} alt="coot" />
				Coots ({count.coots})
			</div>
		</a>
		<a href="/birds/cormorants">
			<div class="photo-link">
				<enhanced:img src={cormorant} alt="cormorant" />
				Cormorants ({count.cormorants})
			</div>
		</a>
		<a href="/birds/cranes">
			<div class="photo-link">
				<enhanced:img src={crane} alt="crane" />
				Cranes ({count.cranes})
			</div>
		</a>
		<a href="/birds/crows">
			<div class="photo-link">
				<enhanced:img src={magpie} alt="magpie" />
				Crows, Jays and Magpies ({count.crows})
			</div>
		</a>
		<a href="/birds/doves">
			<div class="photo-link">
				<enhanced:img src={dove} alt="dove" />
				Doves and Pigeons ({count.doves})
			</div>
		</a>
		<a href="/birds/ducks">
			<div class="photo-link">
				<enhanced:img src={duck} alt="wood duck" />
				Ducks, Swans and Geese ({count.ducks})
			</div>
		</a>
		<a href="/birds/eagles">
			<div class="photo-link">
				<enhanced:img src={hawk} alt="kite" />
				Eagles and Hawks ({count.eagles})
			</div>
		</a>

		<a href="/birds/finches">
			<div class="photo-link">
				<enhanced:img src={finch} alt="finch" />
				Finches ({count.finches})
			</div>
		</a>
		<a href="/birds/flycatchers">
			<div class="photo-link">
				<enhanced:img src={flycatcher} alt="flycatcher" />
				Flycatchers ({count.flycatchers})
			</div>
		</a>

		<a href="/birds/grebes">
			<div class="photo-link">
				<enhanced:img src={grebe} alt="grebe" />
				Grebes ({count.grebes})
			</div>
		</a>
		<a href="/birds/gulls">
			<div class="photo-link">
				<enhanced:img src={tern} alt="tern" />
				Gulls and Terns ({count.gulls})
			</div>
		</a>
		<a href="/birds/herons">
			<div class="photo-link">
				<enhanced:img src={heron} alt="heron" />
				Herons, Egrets and Bitterns ({count.herons})
			</div>
		</a>
		<a href="/birds/ibises">
			<div class="photo-link">
				<enhanced:img src={ibis} alt="ibis" />
				Ibises ({count.ibises})
			</div>
		</a>
		<a href="/birds/loons">
			<div class="photo-link">
				<enhanced:img src={loon} alt="loon" />
				Loons ({count.loons})
			</div>
		</a>
		<a href="/birds/larks">
			<div class="photo-link">
				<enhanced:img src={lark} alt="lark" />
				Larks ({count.larks})
			</div>
		</a>
		<a href="/birds/nuthatches">
			<div class="photo-link">
				<enhanced:img src={nuthatch} alt="nuthatch" />
				Nuthatches ({count.nuthatches})
			</div>
		</a>

		<a href="/birds/osprey">
			<div class="photo-link">
				<enhanced:img src={osprey} alt="osprey" />
				Osprey ({count.osprey})
			</div>
		</a>
		<a href="/birds/owls">
			<div class="photo-link">
				<enhanced:img src={owl} alt="owl" />
				Owls ({count.owls})
			</div>
		</a>

		<a href="/birds/pelicans">
			<div class="photo-link">
				<enhanced:img src={pelican} alt="pelican" />
				Pelicans ({count.pelicans})
			</div>
		</a>
		<a href="/birds/pipits">
			<div class="photo-link">
				<enhanced:img src={pipit} alt="pipit" />
				Pipits ({count.pipits})
			</div>
		</a>
		<a href="/birds/plovers">
			<div class="photo-link">
				<enhanced:img src={plover} alt="plover" />
				Plovers ({count.plovers})
			</div>
		</a>
		<a href="/birds/sandpipers">
			<div class="photo-link">
				<enhanced:img src={sandpiper} alt="sandpiper" />
				Sandpipers ({count.sandpipers})
			</div>
		</a>
		<a href="/birds/shrikes">
			<div class="photo-link">
				<enhanced:img src={shrike} alt="shrike" />
				Shrikes ({count.shrikes})
			</div>
		</a>
		<a href="/birds/sparrows">
			<div class="photo-link">
				<enhanced:img src={sparrow} alt="sparrow" />
				Sparrows ({count.sparrows})
			</div>
		</a>
		<a href="/birds/starlings">
			<div class="photo-link">
				<enhanced:img src={starling} alt="starling" />
				Starlings ({count.starlings})
			</div>
		</a>

		<a href="/birds/stilts">
			<div class="photo-link">
				<enhanced:img src={stilt} alt="stilt" />
				Stilts and Avocets ({count.stilts})
			</div>
		</a>
		<a href="/birds/thrushes">
			<div class="photo-link">
				<enhanced:img src={thrush} alt="thrush" />
				Thrushes and friends ({count.thrushes})
			</div>
		</a>

		<a href="/birds/warblers">
			<div class="photo-link">
				<enhanced:img src={warbler} alt="warbler" />
				Warblers ({count.warblers})
			</div>
		</a>
		<a href="/birds/waxwings">
			<div class="photo-link">
				<enhanced:img src={waxwing} alt="waxwing" />
				Waxwings ({count.waxwings})
			</div>
		</a>
		<a href="/birds/woodpeckers">
			<div class="photo-link">
				<enhanced:img src={woodpecker} alt="woodpecker" />
				Woodpeckers ({count.woodpeckers})
			</div>
		</a>
		<hr />
		<a href="/birds/xIndia">
			<div class="photo-link">
				<enhanced:img src={egret} alt="egret" />
				India ({count.xIndia})
			</div>
		</a>
		<a href="/birds/xSriLanka">
			<div class="photo-link">
				<enhanced:img src={parakeet} alt="parakeet" />
				Sri Lanka ({count.xSriLanka})
			</div>
		</a>
	</main>
</div>

<!-- <ImageModal bind:this={imageModal} {imagesArray} {title} /> -->

<style>
	enhanced\:img {
		border: 1px solid black;
		box-shadow: 0 0 0.5em 0.15em grey;
		height: auto;
		width: 100%;
	}
</style>
