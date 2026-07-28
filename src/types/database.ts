export type UserRole = "customer" | "artisan" | "business" | "admin";
export type SellerStatus = "pending" | "verified" | "rejected" | "suspended";
export type ListingStatus = "draft" | "active" | "out_of_stock" | "archived";
export type OrderStatus =
  | "pending_payment"
  | "confirmed"
  | "processing"
  | "shipped"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "refunded"
  | "returned";
export type PaymentStatus = "pending" | "authorized" | "paid" | "failed" | "refunded";
export type ListingKind = "product" | "service";
export type NotificationKind =
  | "order_update"
  | "message"
  | "follow"
  | "review"
  | "system"
  | "verification"
  | "promotion"
  | "low_stock";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          role: UserRole;
          full_name: string;
          username: string | null;
          avatar_url: string | null;
          phone: string | null;
          bio: string | null;
          city: string | null;
          state: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & { id: string };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
      };
      categories: {
        Row: {
          id: string;
          parent_id: string | null;
          name: string;
          slug: string;
          icon: string | null;
          is_active: boolean;
          sort_order: number;
        };
        Insert: Partial<Database["public"]["Tables"]["categories"]["Row"]>;
        Update: Partial<Database["public"]["Tables"]["categories"]["Row"]>;
      };
      artisans: {
        Row: {
          id: string;
          profile_id: string;
          business_name: string;
          slug: string;
          craft: string;
          story: string | null;
          years_experience: number;
          cover_image_url: string | null;
          status: SellerStatus;
          rating_avg: number;
          rating_count: number;
          follower_count: number;
          total_sales: number;
          city: string | null;
          state: string | null;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["artisans"]["Row"]> & {
          profile_id: string;
          business_name: string;
          slug: string;
          craft: string;
        };
        Update: Partial<Database["public"]["Tables"]["artisans"]["Row"]>;
      };
      businesses: {
        Row: {
          id: string;
          profile_id: string;
          business_name: string;
          slug: string;
          category_id: string | null;
          description: string | null;
          status: SellerStatus;
          rating_avg: number;
          rating_count: number;
          follower_count: number;
          total_sales: number;
          city: string | null;
          state: string | null;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["businesses"]["Row"]> & {
          profile_id: string;
          business_name: string;
          slug: string;
        };
        Update: Partial<Database["public"]["Tables"]["businesses"]["Row"]>;
      };
      listings: {
        Row: {
          id: string;
          kind: ListingKind;
          artisan_id: string | null;
          business_id: string | null;
          category_id: string | null;
          title: string;
          slug: string;
          description: string | null;
          price: number;
          compare_at_price: number | null;
          currency: string;
          stock_quantity: number | null;
          status: ListingStatus;
          is_featured: boolean;
          rating_avg: number;
          rating_count: number;
          order_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["listings"]["Row"]> & {
          kind: ListingKind;
          title: string;
          slug: string;
          price: number;
        };
        Update: Partial<Database["public"]["Tables"]["listings"]["Row"]>;
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          customer_id: string;
          address_id: string | null;
          status: OrderStatus;
          subtotal: number;
          discount_amount: number;
          shipping_amount: number;
          tax_amount: number;
          total_amount: number;
          placed_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["orders"]["Row"]> & { customer_id: string };
        Update: Partial<Database["public"]["Tables"]["orders"]["Row"]>;
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          listing_id: string;
          artisan_id: string | null;
          business_id: string | null;
          title_snapshot: string;
          price_snapshot: number;
          quantity: number;
          status: OrderStatus;
          commission_amount: number;
          seller_payout_amount: number;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["order_items"]["Row"]> & {
          order_id: string;
          listing_id: string;
          title_snapshot: string;
          price_snapshot: number;
        };
        Update: Partial<Database["public"]["Tables"]["order_items"]["Row"]>;
      };
      reviews: {
        Row: {
          id: string;
          reviewer_id: string;
          listing_id: string | null;
          artisan_id: string | null;
          business_id: string | null;
          rating: number;
          title: string | null;
          comment: string | null;
          seller_reply: string | null;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["reviews"]["Row"]> & {
          reviewer_id: string;
          rating: number;
        };
        Update: Partial<Database["public"]["Tables"]["reviews"]["Row"]>;
      };
      notifications: {
        Row: {
          id: string;
          profile_id: string;
          kind: NotificationKind;
          title: string;
          body: string | null;
          link: string | null;
          read_at: string | null;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["notifications"]["Row"]> & {
          profile_id: string;
          kind: NotificationKind;
          title: string;
        };
        Update: Partial<Database["public"]["Tables"]["notifications"]["Row"]>;
      };
      follows: {
        Row: {
          id: string;
          follower_id: string;
          artisan_id: string | null;
          business_id: string | null;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["follows"]["Row"]> & { follower_id: string };
        Update: Partial<Database["public"]["Tables"]["follows"]["Row"]>;
      };
      wishlist_items: {
        Row: { id: string; profile_id: string; listing_id: string; created_at: string };
        Insert: { profile_id: string; listing_id: string };
        Update: Partial<Database["public"]["Tables"]["wishlist_items"]["Row"]>;
      };
    };
    Views: {
      v_listing_cards: {
        Row: {
          id: string;
          kind: ListingKind;
          title: string;
          slug: string;
          price: number;
          compare_at_price: number | null;
          rating_avg: number;
          rating_count: number;
          seller_name: string | null;
          seller_slug: string | null;
          seller_type: string | null;
          thumbnail_url: string | null;
        };
      };
    };
    Enums: {
      user_role: UserRole;
      seller_status: SellerStatus;
      listing_status: ListingStatus;
      order_status: OrderStatus;
      payment_status: PaymentStatus;
      listing_kind: ListingKind;
      notification_kind: NotificationKind;
    };
  };
}
