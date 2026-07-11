export const CATEGORIES = [
    { id: 'all', label: 'Tất cả sản phẩm' },
    { id: 'hac-dong', label: 'Hạc đồng' },
    { id: 'do-tho-dong', label: 'Đồ thờ đồng' },
    { id: 'do-trang-tri', label: 'Đồ trang trí đồng' },
];

export const PRODUCTS = [
    {
        id: 1,
        name: 'Đôi hạc đồng chầu đế rùa',
        category: 'hac-dong',
        price: 8500000,
        image: 'https://images.hostinger.com/208343a7-592b-4bb5-b17a-bcc169560754.png',
        desc: 'Đôi hạc đồng vàng cao 60cm, chạm khắc lông tinh xảo, đế rùa vững chãi.',
        badge: 'Bán chạy',
    },
    {
        id: 2,
        name: 'Hạc đồng vàng lớn khắc lông',
        category: 'hac-dong',
        price: 6200000,
        image: 'https://images.hostinger.com/3c355310-6c06-4865-a965-228fafd3d8d3.png',
        desc: 'Hạc đồng nguyên khối, hoàn thiện bóng cao cấp, nét chạm sắc sảo.',
    },
    {
        id: 3,
        name: 'Hạc đồng phong thủy để bàn',
        category: 'hac-dong',
        price: 2400000,
        image: 'https://images.hostinger.com/51881619-96c3-4b6f-a8c1-82e9050a2103.png',
        desc: 'Hạc đồng nhỏ để bàn, mang ý nghĩa trường thọ và may mắn.',
    },
    {
        id: 4,
        name: 'Đỉnh đồng tai rồng thờ cúng',
        category: 'do-tho-dong',
        price: 5600000,
        image: 'https://images.hostinger.com/05428136-73e5-46b3-94c1-901789e8611e.png',
        desc: 'Đỉnh đồng đốt trầm quai rồng, chạm khắc thủ công, dùng cho bàn thờ gia tiên.',
        badge: 'Mới',
    },
    {
        id: 5,
        name: 'Bộ chân nến & mâm bồng đồng',
        category: 'do-tho-dong',
        price: 3900000,
        image: 'https://images.hostinger.com/e1e9200c-3950-4e78-81be-301a23ffe13e.png',
        desc: 'Bộ đồ thờ gồm chân nến và mâm bồng đồng khảm hoa văn cổ.',
    },
    {
        id: 6,
        name: 'Bộ đồ thờ ngũ sự bằng đồng',
        category: 'do-tho-dong',
        price: 12800000,
        image: 'https://images.hostinger.com/1e34e498-4aa3-4017-94dd-0d8e5d659209.png',
        desc: 'Bộ ngũ sự đầy đủ đỉnh, đôi hạc, đôi chân nến, chế tác tinh xảo.',
        badge: 'Cao cấp',
    },
    {
        id: 7,
        name: 'Bình đồng khắc sen phong cảnh',
        category: 'do-trang-tri',
        price: 4300000,
        image: 'https://images.hostinger.com/b42249fc-df00-4e2c-9f07-fcd2280bc830.png',
        desc: 'Bình đồng trang trí chạm nổi hoa sen và phong cảnh, bề mặt bóng.',
    },
    {
        id: 8,
        name: 'Tượng ngựa đồng phong thủy',
        category: 'do-trang-tri',
        price: 3500000,
        image: 'https://images.hostinger.com/ec8049f5-2ab6-46cd-8b99-9e355989207e.png',
        desc: 'Tượng ngựa phi bằng đồng, biểu tượng thành công và tài lộc.',
        badge: 'Bán chạy',
    },
    {
        id: 9,
        name: 'Đĩa đồng treo tường rồng phượng',
        category: 'do-trang-tri',
        price: 2900000,
        image: 'https://images.hostinger.com/e02ee498-e21b-4d19-b6fc-6667af2c7e8f.png',
        desc: 'Đĩa đồng treo tường chạm nổi long phụng, hoàn thiện màu vàng ấm.',
    },
];

export const formatPrice = (v) =>
    new Intl.NumberFormat('vi-VN').format(v) + ' ₫';
