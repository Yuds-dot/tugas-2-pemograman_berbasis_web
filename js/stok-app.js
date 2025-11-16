const { createApp } = Vue

createApp({
    data() {
        return {
            stok: [
                {
                    kode: "EKMA4116",
                    judul: "Pengantar Manajemen",
                    kategori: "MK Wajib",
                    upbjj: "Jakarta",
                    lokasiRak: "R1-A3",
                    harga: 65000,
                    qty: 28,
                    safety: 20,
                    catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
                },
                {
                    kode: "EKMA4115",
                    judul: "Pengantar Akuntansi",
                    kategori: "MK Wajib",
                    upbjj: "Jakarta",
                    lokasiRak: "R1-A4",
                    harga: 60000,
                    qty: 7,
                    safety: 15,
                    catatanHTML: "<strong>Cover baru</strong>"
                },
                {
                    kode: "BIOL4201",
                    judul: "Biologi Umum (Praktikum)",
                    kategori: "Praktikum",
                    upbjj: "Surabaya",
                    lokasiRak: "R3-B2",
                    harga: 80000,
                    qty: 12,
                    safety: 10,
                    catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
                },
                {
                    kode: "FISIP4001",
                    judul: "Dasar-Dasar Sosiologi",
                    kategori: "MK Pilihan",
                    upbjj: "Makassar",
                    lokasiRak: "R2-C1",
                    harga: 55000,
                    qty: 2,
                    safety: 8,
                    catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
                }
            ],
            currentData: {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ""
            },
            currentIndexEdit: null,
            kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
            upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
            state: {
                showFormModal: false
            },
            error: {
                kode: false,
                judul: false,
                lokasiRak: false
            },
            filter: {
                upbjj: "all",
                kategori: "all",
                lowStock: false,
                sortBy: "none"
            }
        }
    },
    computed: {
        isCurrentDataEmpty() {
            return !Object.entries(this.currentData)
                .filter(([key]) => !['qty', 'safety', 'harga', 'catatanHTML']
                .includes(key))
                .map(([key, value]) => value)
                .every(value => !!value)
        },
        filteredStok() {
            let datas = this.stok;

            if (this.filter.upbjj != "all") {
                datas = datas.filter(data => data.upbjj == this.filter.upbjj);
            }
            if (this.filter.kategori != "all") {
                datas = datas.filter(data => data.kategori == this.filter.kategori)
            }

            // sort by
            if (this.filter.sortBy == "judul") {
                datas = datas.sort((a, b) => a.judul.localeCompare(b.judul))
            } else if (this.filter.sortBy == "stok") {
                datas = datas.sort((a, b) => a.qty - b.qtu)
            } else if (this.filter.sortBy == "harga") {
                datas = datas.sort((a, b) => a.harga - b.harga)
            }

            // low stock
            if (this.filter.lowStock) {
                datas = datas.filter(data => data.qty < data.safety)
            }

            return datas;
        }
    },
    methods: {
        currentStatus(stok) {
            if (stok.qty == 0) {
                return {
                    text: "Kosong",
                    class: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                }
            } else if (stok.qty < stok.safety) {
                return {
                    text: "Menipis",
                    class: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
                }
            } else {
                return {
                    text: "Aman",
                    class: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                }
            }
        },
        onEdit() {
            this.stok[this.currentIndexEdit] = this.currentData;
            this.state.showFormModal = false;
            this.currentIndexEdit = null;
        },
        actionAdd() {
            this.currentData = {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ""
            };
            this.state.showFormModal = true;
        },
        onAdd() {
            this.stok.push({ ...this.currentData });
            this.state.showFormModal = false;
        }
    },
    watch: {
        currentData: {
            handler(newValue, oldValue) {
                this.error.kode = this.currentData.kode.length > 20;
                this.error.judul = this.currentData.judul.length > 50;
                this.error.lokasiRak = this.currentData.lokasiRak.length > 30;
            },
            deep: true
        }
    }
}).mount('#app')