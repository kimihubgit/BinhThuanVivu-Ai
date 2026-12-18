package seed

import (
	"time"

	"binhthuanvivu-api/internal/models"
)

// extraFoodPlaces brings the "an-uong" category to 30 places (8 Lẩu thả, 8 Bánh căn, 8 Răng mực nướng, 6 Bánh quai vạc)
func extraFoodPlaces(now time.Time) []models.Place {
	type specDef struct {
		Slug       string
		Name       string
		Specialty  string
		District   string
		Address    string
		Phone      string
		Hours      string
		Price      string
		Rating     float64
		Reviews    int
		Rank       int
		Tagline    string
		CoverImage string
		Lat        float64
		Lng        float64
	}

	defs := []specDef{
		// +6 Lẩu thả (existing 2 -> total 8)
		{"lau-tha-soc-nau-mui-ne", "Lẩu Thả Sóc Nâu Mũi Né", "Lẩu thả", "Mũi Né", "05 Nguyễn Đình Chiểu, Hàm Tiến, TP. Phan Thiết", "0252 3847 120", "10:00 – 22:00", "220.000đ – 420.000đ", 4.8, 174, 7, "Lẩu thả cá mai chuẩn vị ngư dân trong không gian nhà hàng sân vườn thoáng mát", "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80", 10.9518, 108.2310},
		{"lau-tha-ngoc-suong-phan-thiet", "Nhà Hàng Lẩu Thả Ngọc Sương", "Lẩu thả", "TP. Phan Thiết", "124 Nguyễn Đình Chiểu, Phú Hài, TP. Phan Thiết", "0252 3812 909", "10:00 – 21:30", "200.000đ – 480.000đ", 4.7, 138, 8, "Mẹt lẩu thả đầy đặn kèm gỏi cá mai và nước lèo ngọt thanh từ xương cá biển", "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1200&q=80", 10.9450, 108.1890},
		{"lau-tha-cay-bang-phu-hai", "Quán Cây Bàng Lẩu Thả & Hải Sản", "Lẩu thả", "TP. Phan Thiết", "02 Nguyễn Đình Chiểu, Phú Hài, TP. Phan Thiết", "0252 3812 555", "09:30 – 22:00", "180.000đ – 450.000đ", 4.8, 310, 9, "Quán hải sản & lẩu thả lâu đời nổi tiếng nhất khu vực dốc Hoàng Hôn Phú Hài", "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80", 10.9432, 108.1765},
		{"lau-tha-mui-ne-deli", "Mũi Né Deli Lẩu Thả", "Lẩu thả", "Mũi Né", "360 Nguyễn Thông, Phú Hài, TP. Phan Thiết", "0252 3741 666", "10:00 – 22:00", "240.000đ – 500.000đ", 4.8, 152, 10, "Phục vụ lẩu thả trình bày tinh tế trên cánh hoa chuối đỏ kèm nước chấm đậu phộng béo ngậy", "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80", 10.9488, 108.1982},
		{"lau-tha-bien-xanh-ham-tien", "Lẩu Thả Biển Xanh Hàm Tiến", "Lẩu thả", "Mũi Né", "88 Huỳnh Thúc Kháng, Hàm Tiến, TP. Phan Thiết", "0918 223 441", "10:30 – 22:30", "160.000đ – 380.000đ", 4.7, 118, 11, "Hải sản tươi trong ngày, bàn sát biển đón gió chiều cực thoáng", "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80", 10.9565, 108.2590},
		{"lau-tha-phu-quy-hai-au", "Lẩu Thả Hải Âu Đảo Phú Quý", "Lẩu thả", "Đảo Phú Quý", "Đường 27/4, Tam Thanh, Huyện Phú Quý", "0945 811 290", "10:00 – 21:30", "190.000đ – 390.000đ", 4.8, 94, 12, "Phiên bản lẩu thả cá mú đỏ và cá mai tươi đánh bắt trực tiếp quanh đảo Phú Quý", "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80", 10.5201, 108.9411},

		// +6 Bánh căn (existing 2 -> total 8)
		{"banh-can-co-ba-tuyen-quang", "Bánh Căn Cô Ba Tuyên Quang", "Bánh căn", "TP. Phan Thiết", "168 Tuyên Quang, Bình Hưng, TP. Phan Thiết", "0908 334 119", "15:00 – 21:00", "30.000đ – 60.000đ", 4.8, 168, 13, "Bánh căn đổ khuôn đất giòn rụm kèm xíu mại nóng và cá kho rục xương", "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80", 10.9308, 108.1062},
		{"banh-can-duyen-hai-hung-long", "Bánh Căn Duyên Hải Hưng Long", "Bánh căn", "TP. Phan Thiết", "42 Ngô Sĩ Liên, Đức Thắng, TP. Phan Thiết", "0913 778 210", "16:00 – 22:00", "25.000đ – 55.000đ", 4.7, 142, 14, "Quán ruột của người dân Đức Thắng với 3 loại nước chấm đậm vị biển", "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80", 10.9225, 108.0980},
		{"banh-can-hai-san-hai-thuong", "Bánh Căn Hải Sản Hải Thượng", "Bánh căn", "TP. Phan Thiết", "95 Hải Thượng Lãn Ông, Phú Trinh, TP. Phan Thiết", "0937 551 890", "15:30 – 21:30", "35.000đ – 70.000đ", 4.8, 129, 15, "Đầy ắp tôm mực tươi sống nướng trên khuôn đất nung thơm nức góc phố", "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=80", 10.9351, 108.1045},
		{"banh-can-co-tam-cho-mui-ne", "Bánh Căn Cô Tám Chợ Mũi Né", "Bánh căn", "Mũi Né", "12 Huỳnh Thúc Kháng, Mũi Né, TP. Phan Thiết", "0984 112 670", "06:00 – 10:30", "25.000đ – 45.000đ", 4.7, 112, 16, "Bánh căn sáng nóng hổi sát chợ Mũi Né, giá địa phương siêu mềm", "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80", 10.9438, 108.2845},
		{"banh-can-ut-be-tran-hung-dao", "Bánh Căn Út Bé Trần Hưng Đạo", "Bánh căn", "TP. Phan Thiết", "312 Trần Hưng Đạo, Bình Hưng, TP. Phan Thiết", "0909 441 520", "16:00 – 22:00", "30.000đ – 65.000đ", 4.8, 156, 17, "Chén nước chấm pha xoài xanh và da heo giòn rụm cực bắt miệng", "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80", 10.9295, 108.1012},
		{"banh-can-la-gi-co-mai", "Bánh Căn Cô Mai La Gi", "Bánh căn", "La Gi", "58 Thống Nhất, Phước Hội, TX. La Gi", "0917 889 302", "15:00 – 21:00", "25.000đ – 50.000đ", 4.7, 88, 18, "Đặc sản bánh căn La Gi với nước cá kho tiêu thơm cay đặc trưng", "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80", 10.6625, 107.7720},

		// +7 Răng mực nướng (existing 1 -> total 8)
		{"rang-muc-hanh-nguyen-tat-thanh", "Răng Mực Nướng Hạnh", "Răng mực nướng", "TP. Phan Thiết", "18 Nguyễn Tất Thành, Hưng Long, TP. Phan Thiết", "0908 776 512", "16:30 – 22:30", "35.000đ – 85.000đ", 4.8, 164, 19, "Răng mực to giòn, nướng sa tế và xào bơ tỏi chấm bánh mì nóng giòn", "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80", 10.9281, 108.1112},
		{"rang-muc-co-thu-bo-ke-ca-ty", "Răng Mực Cô Thu Bờ Kè Cà Ty", "Răng mực nướng", "TP. Phan Thiết", "74 Phạm Văn Đồng, Bình Hưng, TP. Phan Thiết", "0933 219 884", "17:00 – 23:00", "30.000đ – 80.000đ", 4.7, 145, 20, "Ngồi hóng gió sông Cà Ty thưởng thức răng mực nướng than và bánh tráng mắm ruốc", "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1200&q=80", 10.9255, 108.1038},
		{"rang-muc-cho-dem-phan-thiet", "Răng Mực Nướng Chợ Đêm Phan Thiết", "Răng mực nướng", "TP. Phan Thiết", "Đường Nguyễn Phúc Nguyên, Phú Thủy, TP. Phan Thiết", "0972 604 331", "17:30 – 23:30", "30.000đ – 75.000đ", 4.6, 121, 21, "Tụ điểm ăn vặt tối sôi động với đủ món răng mực chiên bột, hấp gừng, nướng muối ớt", "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80", 10.9362, 108.1140},
		{"rang-muc-ba-bay-doi-duong", "Răng Mực Bà Bảy Đồi Dương", "Răng mực nướng", "TP. Phan Thiết", "12 Lê Lợi, Hưng Long, TP. Phan Thiết", "0916 540 228", "16:00 – 22:00", "30.000đ – 75.000đ", 4.8, 134, 22, "Ngay sát công viên biển Đồi Dương, răng mực tươi ướp đậm vị nướng vừa lửa", "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1200&q=80", 10.9275, 108.1161},
		{"rang-muc-bo-ke-mui-ne-88", "Răng Mực & Ốc Nướng Bờ Kè 88", "Răng mực nướng", "Mũi Né", "88 Nguyễn Đình Chiểu, Hàm Tiến, TP. Phan Thiết", "0909 811 452", "16:00 – 23:00", "45.000đ – 110.000đ", 4.7, 109, 23, "Răng mực nướng sa tế ăn kèm ốc hương rang muối ớt view biển Mũi Né", "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80", 10.9540, 108.2392},
		{"rang-muc-be-na-vo-thi-sau", "Răng Mực Bé Na Võ Thị Sáu", "Răng mực nướng", "TP. Phan Thiết", "184 Võ Thị Sáu, Hưng Long, TP. Phan Thiết", "0981 203 779", "16:00 – 22:30", "35.000đ – 85.000đ", 4.8, 118, 24, "Nổi tiếng với món răng mực xào bơ tỏi béo thơm và nước chấm tắc cay", "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80", 10.9280, 108.1088},
		{"rang-muc-co-lien-phu-thuy", "Răng Mực Cô Liên Phú Thủy", "Răng mực nướng", "TP. Phan Thiết", "145 Thủ Khoa Huân, Phú Thủy, TP. Phan Thiết", "0934 712 005", "16:30 – 22:30", "30.000đ – 75.000đ", 4.7, 92, 25, "Quán vỉa hè sạch sẽ, phục vụ nhanh, cực hợp đi nhóm bạn buổi tối", "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80", 10.9340, 108.1135},

		// +5 Bánh quai vạc (existing 1 -> total 6)
		{"banh-quai-vac-co-nga-doi-duong", "Bánh Quai Vạc Cô Nga Đồi Dương", "Bánh quai vạc", "TP. Phan Thiết", "Công viên Đồi Dương, Lê Lợi, TP. Phan Thiết", "0912 330 418", "14:00 – 19:00", "20.000đ – 40.000đ", 4.8, 146, 26, "Gánh bánh quai vạc nổi tiếng nhất bãi biển Đồi Dương, vỏ mỏng nhân tôm ngọt", "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1200&q=80", 10.9272, 108.1178},
		{"banh-quai-vac-ba-sau-duc-nghia", "Bánh Quai Vạc Bà Sáu Đức Nghĩa", "Bánh quai vạc", "TP. Phan Thiết", "105 Trưng Trắc, Đức Nghĩa, TP. Phan Thiết", "0907 412 889", "07:00 – 18:00", "25.000đ – 50.000đ", 4.8, 117, 27, "Làm thủ công mỗi sáng sớm, có cả nhân tôm rim và nhân đậu xanh truyền thống", "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80", 10.9250, 108.0965},
		{"banh-quai-vac-cho-phu-thuy", "Bánh Quai Vạc Chợ Phú Thủy", "Bánh quai vạc", "TP. Phan Thiết", "Cổng chợ Phú Thủy, Thủ Khoa Huân, TP. Phan Thiết", "0985 610 223", "06:30 – 17:30", "20.000đ – 45.000đ", 4.7, 98, 28, "Ăn kèm chả cá Phan Thiết chiên nóng và nước mắm ớt tỏi đậm vị", "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80", 10.9339, 108.1119},
		{"banh-quai-vac-co-ut-mui-ne", "Bánh Quai Vạc Cô Út Mũi Né", "Bánh quai vạc", "Mũi Né", "210 Huỳnh Thúc Kháng, Mũi Né, TP. Phan Thiết", "0932 418 770", "13:30 – 19:00", "25.000đ – 45.000đ", 4.7, 84, 29, "Vỏ bánh trong dai không bở, rắc nhiều mỡ hành và hành phi thơm giòn", "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80", 10.9461, 108.2795},
		{"banh-quai-vac-ha-van-tran-phu", "Bánh Quai Vạc Hà Vân Trần Phú", "Bánh quai vạc", "TP. Phan Thiết", "64 Trần Phú, Đức Nghĩa, TP. Phan Thiết", "0919 802 511", "08:00 – 20:00", "30.000đ – 60.000đ", 4.8, 105, 30, "Chuyên đóng hộp sạch đẹp cho du khách mua đặc sản Phan Thiết về làm quà", "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1200&q=80", 10.9268, 108.0989},
	}

	out := make([]models.Place, 0, len(defs))
	for i, d := range defs {
		out = append(out, models.Place{
			Slug:        d.Slug,
			Name:        d.Name,
			Category:    "an-uong",
			Subcategory: "dac-san",
			Specialty:   d.Specialty,
			Tagline:     d.Tagline,
			Description: d.Tagline + ". Quán được người địa phương Bình Thuận bình chọn và kiểm chứng chất lượng nguyên liệu tươi mỗi ngày.",
			Highlights: []string{
				"Nguyên liệu tươi mới chế biến trong ngày",
				"Hương vị đặc sản chuẩn Phan Thiết – Bình Thuận",
				"Giá niêm yết rõ ràng, phục vụ thân thiện",
			},
			Address:     d.Address,
			District:    d.District,
			Phone:       d.Phone,
			Hours:       d.Hours,
			PriceRange:  d.Price,
			Rating:      d.Rating,
			ReviewCount: d.Reviews,
			Featured:    false,
			Rank:        d.Rank,
			CoverImage:  d.CoverImage,
			Gallery:     []string{d.CoverImage},
			Amenities:   []string{"Đông khách địa phương", "Mang về", "Gửi xe tiện lợi"},
			Lat:         d.Lat,
			Lng:         d.Lng,
			CreatedAt:   now.AddDate(0, 0, -(i + 1)),
		})
	}
	return out
}
