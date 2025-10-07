// // class Parent {
// //     constructor(greeting){
// //         this.greeting = greeting;
// //     }
// //     // method
// //     parentSay() {
// //         console.log(${this.greeting} this is the parent class.);
// //     }
// // }

// // // child class
// // class Child extends Parent {
// //     constructor(greeting, name){
// //         super(greeting);
// //         this.name = name;
// //     }
// //     // method
// //     childSay(){
// //         console.log(${this.greeting} , ${this.name} this is the child class.);
// //     }
// // }

// // // instantiate parent
// // let parent1 = new Parent("Hai");
// // parent1.parentSay();

// // // insantiate child
// // let child1 = new Child("Hello", "Mark");
// // child1.childSay();

// //  Parent Class: Vehicle
// class Vehicle {
//     constructor(brand, kecepatan) {
//         this.brand = brand; // Property brand
//         this.kecepatan = kecepatan; // Property kecepatan
//     }

//     // Method untuk menampilkan informasi
//     displayInfo() {
//         return `${this.brand} dengan kecepatan ${this.kecepatan} m`;
//     }
// }

// // Child Class 1: Car
// class Car extends Vehicle {
//     constructor(brand, kecepatan) {
//         super(brand, kecepatan); // Memanggil constructor Parent
//     }

//     // Override method untuk menampilkan informasi Car
//     displayInfo() {
//         return `Mobil: ${super.displayInfo()}`;
//     }
// }

// // Child Class 2: Motorcycle
// class Motorcycle extends Vehicle {
//     constructor(brand, kecepatan) {
//         super(brand, kecepatan); // Memanggil constructor Parent
//     }

//     // Override method untuk menampilkan informasi Motorcycle
//     displayInfo() {
//         return `Motor: ${super.displayInfo()}`;
//     }
// }

// // Contoh penggunaan
// const car = new Car('Toyota', 120);
// console.log(car.displayInfo()); // Output: Mobil: Toyota dengan kecepatan 120 m

// const motorcycle = new Motorcycle('Yamaha', 80);
// console.log(motorcycle.displayInfo()); // Output: Motor: Yamaha dengan kecepatan 80 m

class Peserta {
  constructor(nama, umur, nilai) {
    this.nama = nama;
    this.umur = umur;
    this.nilai = nilai;
  }

  get nilai() {
    return this._nilai;
  }

  set nilai(x) {
    if (value < 0) {
      console.log("Nilai tidak boleh negatif!");
    } else if (value > 10) {
      console.log("Nilai tidak boleh lebih dari 100!");
    } else {
      this._nilai = value;
    }
  }

  countNilai() {
    if (this.nilai >= 90) {
      console.log(Nilai kamu: ${this.nilai} (A));
    } else if (this.nilai >= 80) {
      console.log(Nilai kamu ${this.nilai} (B));
    } else if (this.nilai >= 70) {
      console.log(Nilai kamu ${this.nilai} (C));
    } else if (this.nilai >= 60) {
      console.log(Nilai kamu: ${this.nilai} (D));
    } else {
      console.log(Nilai kamu: ${this.nilai} - Kamu tidak lulus!);
    }
  }
}

class ProgramWeb extends Peserta {
  constructor(nama, umur, nilai) {
    super(nama, umur, nilai);
    this.jurusan = "Program Web";
  }

  infoJurusan() {
    console.log(${this.nama} terdaftar di jurusan ${this.jurusan});
  }
}

class Desain extends Peserta {
  constructor(nama, umur, nilai) {
    super(nama, umur, nilai);
    this.jurusan = "Desain";
  }

  infoJurusan() {
    console.log(Nama: ${this.nama} terdaftar di jurusan ${this.jurusan});
  }
}

const peserta = new Peserta("Budi", 24, 90);
console.log(
  Nama: ${peserta.nama}, Umur: ${peserta.umur}, Nilai: ${peserta.nilai}
);
peserta.countNilai();

const programweb = new ProgramWeb("Andre", 29, 90);
programweb.infoJurusan();

const desain = new Desain("RIzal", 26, 90);
desain.infoJurusan();