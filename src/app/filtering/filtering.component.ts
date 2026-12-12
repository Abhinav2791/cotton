import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product';
import { Category } from '../models/category';
import { EmailService } from '../services/email.service';
import emailjs, { EmailJSResponseStatus } from 'emailjs-com';

@Component({
  selector: 'app-filtering',
  templateUrl: './filtering.component.html',
  styleUrls: ['./filtering.component.css']
})
export class FilteringComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  sortOrder: 'asc' | 'desc' = 'asc';
  selectedCategory: string = 'All Products';
  searchQuery: string = '';
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;
  inquiryQuantity: number = 1;
  inquiryPhone: string = '';
  inquiryHospital: string = '';
  senderEmail: string = '';
  feedbackMessage: string = '';

  sendFeedback() {
    const templateParams = {
      message: this.feedbackMessage,
      email: this.senderEmail
    };

    emailjs.send(
        'service_6kszpzn',
        'template_gwq81if',
        templateParams,
        'jidyyMGF0GYXxgIrk'
      )
      .then(
        (response: EmailJSResponseStatus) => {
          console.log('SUCCESS!', response.status, response.text);
          alert('Product inquiry sent successfully! Our medical supplies representative will contact you shortly.');
        },
        (err) => {
          console.error('FAILED...', err);
          alert('Failed to send inquiry. Please try again or call our specialist directly.');
        }
      );
  }

  openProductDetails(product: Product): void {
    this.selectedProduct = product;
    this.inquiryQuantity = 1;
  }

  increaseQuantity(): void {
    this.inquiryQuantity++;
  }

  decreaseQuantity(): void {
    if (this.inquiryQuantity > 1) {
      this.inquiryQuantity--;
    }
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/cotton-products/gallery_cotton_wool_1791628193320.jpg';
  }

  getWhatsAppLink(product: Product | null): string {
    if (!product) return 'https://wa.me/918700896303';
    const text = `Hello Cottonward! I want to order / inquire about:
*Product*: ${product.name}
*Category*: ${product.category}
*Quantity*: ${this.inquiryQuantity} Unit(s)
*Price*: ₹${product.price * this.inquiryQuantity} (₹${product.price}/unit)

Please provide quotation, bulk discount details, and delivery timeline.`;
    return `https://wa.me/918700896303?text=${encodeURIComponent(text)}`;
  }

  getGmailLink(product: Product | null): string {
    if (!product) return 'mailto:suryakondisetti@gmail.com';
    const subject = `Order Inquiry for ${product.name}`;
    const body = `Hi Cottonward Sales Team,

I would like to place an order inquiry for:

- Product Name: ${product.name}
- Category: ${product.category}
- Quantity Needed: ${this.inquiryQuantity}
- Total Price: ₹${product.price * this.inquiryQuantity} (₹${product.price}/unit)

Please respond with quotation and delivery options.

Thank you!`;
    return `mailto:suryakondisetti@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  sendProductInquiry(): void {
    if (!this.selectedProduct) return;
    alert(`Thank you! Your order inquiry for "${this.selectedProduct.name}" (Quantity: ${this.inquiryQuantity}, Total: ₹${this.selectedProduct.price * this.inquiryQuantity}) has been registered. Our medical team will reach out to ${this.senderEmail || 'you'} immediately.`);
    this.feedbackMessage = '';
  }

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private emailService: EmailService
  ) { }

  ngOnInit(): void {
    // Subscribe to changes in route parameters
    this.route.paramMap.subscribe(paramMap => {
      const categoryName = paramMap.get('categoryName');
      this.selectedCategory = categoryName || 'All Products';
      if (this.selectedCategory.toLowerCase() === 'all') {
        this.selectedCategory = 'All Products';
      }
      this.loadProducts();
    });

    // Fetch categories initially
    this.categories = this.productService.getCategories();
  }

  loadProducts(): void {
    // Fetch products based on the selected category
    this.products = this.productService.filterProductsByCategory(this.selectedCategory);
    this.filterProducts();
  }

  onCategorySelect(category: string): void {
    this.selectedCategory = category;
    this.loadProducts();
  }

  onSortChange(order: 'asc' | 'desc'): void {
    this.sortOrder = order;
    this.products = this.productService.sortProductsByPrice(order);
  }

  filterProducts(): void {
    const normalizedQuery = this.searchQuery.replace(/\s+/g, '').toLowerCase();

    this.filteredProducts = this.products.filter(product => {
      const normalizedProductName = product.name.replace(/\s+/g, '').toLowerCase();
      return normalizedProductName.includes(normalizedQuery) &&
        (this.selectedCategory === 'All Products' || product.category === this.selectedCategory);
    });
  }





}
