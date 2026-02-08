export class RegisterDTO {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;

  constructor(data: any) {
    this.email = data.email || "";
    this.password = data.password || "";
    this.firstName = data.firstName || "";
    this.lastName = data.lastName || "";
    this.phone = data.phone || "";
  }

  validate(): string | null {
  // SIMPLE EMAIL VALIDATION
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!this.email) {
    return "Email is required";
  }
  
  if (!emailRegex.test(this.email)) {
    return "Invalid email format";
  }
  
  if (!this.password || this.password.length < 6) {
    return "Password must be at least 6 characters";
  }
  if (!this.firstName || !this.lastName) {
    return "First name and last name are required";
  }
  return null;
}
  toDatabase() {
    return {
      email: this.email,
      password: this.password,
      firstName: this.firstName,
      lastName: this.lastName,
      phone: this.phone || null,
    };
  }
}
export class LoginDTO {
  email: string;
  password: string;

  constructor(data: any) {
    this.email = data.email || "";
    this.password = data.password || "";
  }

  validate(): string | null {
    if (!this.email || !this.password) {
      return "Email and password are required";
    }
    return null;
  }
}

export class UpdateProfileDTO {
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;

  constructor(data: any) {
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.phone = data.phone;
    this.address = data.address;
    this.city = data.city;
    this.country = data.country;
    this.postalCode = data.postalCode;
  }

  hasUpdates(): boolean {
    return Object.values(this).some((val) => val !== undefined);
  }

  toDatabase() {
    const obj: any = {};
    if (this.firstName !== undefined) obj.firstName = this.firstName;
    if (this.lastName !== undefined) obj.lastName = this.lastName;
    if (this.phone !== undefined) obj.phone = this.phone;
    if (this.address !== undefined) obj.address = this.address;
    if (this.city !== undefined) obj.city = this.city;
    if (this.country !== undefined) obj.country = this.country;
    if (this.postalCode !== undefined) obj.postalCode = this.postalCode;
    return obj;
  }
}

export class ResponseUserDTO {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  role: string;
  createdAt: Date;

  constructor(user: any) {
    this.id = user.id;
    this.email = user.email;
    this.firstName = user.firstName;
    this.lastName = user.lastName;
    this.phone = user.phone;
    this.address = user.address;
    this.city = user.city;
    this.country = user.country;
    this.postalCode = user.postalCode;
    this.role = user.role;
    this.createdAt = user.createdAt;
  }

  toJSON() {
    return {
      id: this.id,
      email: this.email,
      firstName: this.firstName,
      lastName: this.lastName,
      phone: this.phone,
      address: this.address,
      city: this.city,
      country: this.country,
      postalCode: this.postalCode,
      role: this.role,
      createdAt: this.createdAt,
    };
  }
}