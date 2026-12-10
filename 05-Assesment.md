# Weekly Test

Batch    : 37
Talent   : <Raissa>
Materi   : Test Database - SQL 
Waktu    : 50 Menit

> Isi jawaban sesuai nomor soal yang diberikan


### Soal 1

```md
<pada tabel product seharusnya mempunyai relasi many to many terhadap tabel supplier sehingga perlu menambahkan tabel lagi
>
```




### Soal 2

```md
<pada tabel order memiliki relasi many to many terhadap product_information sehingga dipecah menjadi order_item
>




### Soal 3

```sql
<SELECT p.product_name, i.quantity,i.unit_price, (i.quantity * i.unit_price)AS Subtotal 
FROM oe.product_information p
JOIN oe.order_items i
ON p.product_id = i.product_id
WHERE order_id = 5;>




```

### Soal 4

```sql
<tuliskan codenya bedasarkan gambar (select)
SELECT country_id, COUNT(*) AS jumlah_pelanggan
FROM oe.customers
GROUP BY country_id
ORDER BY jumlah_pelanggan DESC>

```


### Soal 5

```sql
<SELECT c.customer_id,c.customer_name, c.country_id, COUNT(o.order_id)jumlah_order, SUM(unit_price) AS total_belanja
FROM oe.customers c 
JOIN oe.orders o
ON c.customer_id = o.customer_id
JOIN oe.order_items i
ON  o.order_id = i.order_id
GROUP BY c.customer_id
ORDER BY total_belanja DESC>



```

### Soal 6

```sql
<isi jawaban disini>
```

### Soal 7

```sql
<isi jawaban disini>
```

### Soal 8

```sql
<isi jawaban disini>
```

### Soal 9

```sql
<isi jawaban disini>
```

### Soal 10

```sql
<isi jawaban disini>
```
