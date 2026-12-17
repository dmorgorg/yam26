<script>
	import HomeIcon from '#lib/components/HomeIcon.svelte';
	import Spacer from '#lib/components/Spacer.svelte';
	import favicon from '#lib/assets/camera.png';
	// import homeBird from '#lib/images/birds/2026/07/2026-07-31-182041-PR.jpg?enhanced';
	// // import homeJeannette from '#lib/images/jeannette/1960.jpg?enhanced';
	// import homeBirdList from '#lib/images/birds/2026/10/2026-10-06-153504.jpg?enhanced';

	// import warts from '#lib/images/2024SpainAndPortugal/2024-05-16-151818.jpg?enhanced';
	import '#lib/styling/app.scss';
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- <div class="outer"> -->
<div class="container">
	<header class="top-matter">
		<HomeIcon fontSize="3vw" />
	</header>
	<div class="wrapper">
		<div class="home-page-links-container">
			<a href="/birds">
				<div class="photo-link">
					<enhanced:img
						src="#lib/images/birds/2026/07/2026-07-31-182041-PR.jpg"
						alt="cedar waxwing"
					/>
					Birds...
				</div>
			</a>

			<a href="/jeannette">
				<div class="photo-link">
					<enhanced:img src="#lib/images/jeannette/1960.jpg" alt="jeannette in berne" />
					Jeannette Elisabeth Morgan (n&eacute;e&nbsp;Blanc) 14th&nbsp;July,&nbsp;1932&ndash;13th&nbsp;November,&nbsp;2024
				</div>
			</a>

			<a href="/birdlist">
				<div class="photo-link">
					<!-- <div class="w-50"> -->
					<enhanced:img src="#lib/images/birds/2026/10/2026-10-06-153504.jpg" alt="bird" />
					My Bird-Photos List
					<!-- </div> -->
				</div>
			</a>

			<a href="/wallArt">
				<div class="photo-link">
					<enhanced:img
						src="#lib/images/2024SpainAndPortugal/05/2024-05-16-151818.jpg"
						alt=" wall art"
					/>
					Wall Art
				</div>
			</a>

			<a href="/2025Spain">
				<div class="photo-link">
					<enhanced:img src="#lib/images/2024SriLanka/04/2024-04-01-150751.jpg" alt="spain" />
					2025 Spain (Santander to Valencia and beyond)
				</div>
			</a>

			<a href="/2024SpainAndPortugalOne">
				<div class="photo-link">
					<enhanced:img
						src="#lib/images/2024SpainAndPortugal/05/2024-05-11-180051.jpg"
						alt="spain"
					/>
					2024 Spain and Portugal I
				</div>
			</a>
			<a href="/2024SpainAndPortugalTwo">
				<div class="photo-link">
					<enhanced:img
						src="#lib/images/2024SpainAndPortugal/06/2024-06-28-115300.jpg"
						alt="spain"
					/>
					2024 Spain and Portugal II
				</div>
			</a>
			<a href="/2024SriLankaOne">
				<div class="photo-link">
					<enhanced:img src="#lib/images/2024SriLanka/02/2024-02-06-014523.jpg" alt="spain" />
					2024 Sri Lanka I
				</div>
			</a>
			<a href="/2024SriLankaTwo">
				<div class="photo-link">
					<enhanced:img src="#lib/images/2024SriLanka/04/2024-04-01-150751.jpg" alt="spain" />
					2024 Sri Lanka II
				</div>
			</a>
		</div>
	</div>
</div>

<!-- </div> -->

<style>
	.container {
		display: flex;
		flex-direction: column;
		height: 100vh;
		overflow-y: scroll;
	}

	.wrapper {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.home-page-links-container {
		align-items: center;
		display: flex;
		flex-wrap: wrap;
		gap: 2em;
		justify-content: space-evenly;
		width: 90%;
		margin-inline: auto;
		margin-bottom: 2em;

		a:link,
		a:visited,
		a:active {
			text-decoration: none;
			color: inherit;
		}

		.photo-link {
			font-family: 'text';
			font-size: 70%;
			text-align: center;
			width: 14vw;
		}
	}

	enhanced\:img {
		box-shadow: 2px 2px 15px 5px #999;
		height: auto;
		width: 100%;
		border: 2px solid black;
	}
</style>
