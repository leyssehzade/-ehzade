PRAGMA foreign_keys = ON;

CREATE INDEX products_by_category_active_order
ON products(category_id, is_active, sort_order);

CREATE INDEX product_materials_by_material_product
ON product_materials(material_id, product_id);

CREATE INDEX stores_by_province_active_order
ON stores(province_code, is_active, sort_order);

CREATE INDEX projects_by_active_order
ON projects(is_active, sort_order);
