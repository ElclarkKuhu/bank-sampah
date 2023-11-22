<script lang="ts">
	import '$styles/button.css';
	export let data;
</script>

<div>
	User Count: {data.user_count}
</div>
<div>
	Deposit Count: {data.deposit_count}
</div>
<div>
	Withdraw Count: {data.withdraw_count}
</div>

<!-- <a class="button" href="/app/admin/user">Pengguna</a> -->
<!-- <a class="button" href="/app/admin/price">Harga - harga</a> -->
<a class="button" href="/app/admin/deposit?status_id=1">Permintaan Setoran</a>
<a class="button" href="/app/admin/withdraw?status_id=1">Permintaan Penarikan</a>
<a class="button" href="/app/">Back</a>
