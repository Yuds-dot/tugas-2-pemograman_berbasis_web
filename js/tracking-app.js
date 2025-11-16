const { createApp } = Vue

createApp({
    data() {
        return {
                tracking: {
                "DO2025-0001": {
                    nim: "123456789",
                    nama: "Rina Wulandari",
                    status: "Dalam Perjalanan",
                    ekspedisi: "JNE",
                    tanggalKirim: "2025-08-25",
                    paket: "PAKET-UT-001",
                    total: 120000,
                    perjalanan: [
                        { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                        { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
                        { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
                    ]
                }
            },
            pengirimanList: [
                { kode: "REG", nama: "Reguler (3-5 hari)" },
                { kode: "EXP", nama: "Ekspres (1-2 hari)" }
            ],
            paket: [
                { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
                { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
            ],
            currentData: {
                kode: "",
                nim: "",
                nama: "",
                status: "",
                ekspedisi: "",
                tanggalKirim: "",
                paket: "",
                total: 0,
                perjalanan: []
            },
            currentIndexPaket: null,
            state: {
                showFormModal: false,
                showRouteModal: false
            },
            error: {
                nama: false,
                nim: false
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
                .filter(([key]) => !['perjalanan']
                .includes(key))
                .map(([key, value]) => value)
                .every(value => !!value)
        },
        currentPaket() {
            if (!this.currentData.paket) return;
            const paketIdx = this.paket.findIndex(p => p.kode == this.currentData.paket);
            if (paketIdx < - 0) return;
            return this.paket[paketIdx];
        }
    },
    methods: {
        actionAdd() {
            const date = new Date();
            this.currentData = {
                kode: `DO${date.getFullYear()}-000${Object.keys(this.tracking).length + 1}`,
                nim: "",
                nama: "",
                status: "Dalam Perjalanan",
                ekspedisi: "",
                tanggalKirim: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`,
                paket: "",
                total: 0,
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: JAKARTA" },
                    { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" }
                ]
            };
            this.state.showFormModal = true;
        },
        onAdd() {
            const { kode, ...restData } = this.currentData;
            this.tracking[kode] = { ...restData };
            this.state.showFormModal = false;
        }
    },
    watch: {
        currentData: {
            handler(newValue, oldValue) {
                this.error.nama = this.currentData.nama.length > 50;
                this.error.nim = this.currentData.nim.length > 50;
            },
            deep: true
        }
    }
}).mount('#app')